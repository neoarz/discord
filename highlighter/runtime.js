// High-level wrapper classes over the arborium-rt ABI.
import { ArboriumError, putUtf8, readUtf8, resolveText, resolveWasm, } from "./abi.js";
/**
 * Load the host wasm and the arborium-rt SIDE_MODULE into it. Both assets ship
 * inside this package (`dist/host/` and `dist/runtime/`) and are resolved
 * relative to the compiled module — bundlers trace the specifiers, Node
 * resolves them directly. Host + SIDE_MODULE are versioned together at
 * publish time, so no runtime version check is performed.
 */
export async function loadArboriumRuntime() {
    const factory = await loadBundledHostModuleFactory();
    // The host is built with `-sENVIRONMENT=web,worker`, which drops the
    // Node branch (and therefore the `await import("module")` that breaks
    // rspack/webpack static analysis). That leaves the loader expecting to
    // fetch its companion wasm off the script URL — we pre-fetch via our
    // own `resolveWasm` so both Node (`file:` URL) and web (`http(s):`)
    // paths go through the same bytes-in-hand route.
    const [hostWasm, runtimeBytes] = await Promise.all([
        resolveWasm(new URL("./host/web-tree-sitter.wasm", import.meta.url)),
        resolveWasm(new URL("./runtime/arborium_emscripten_runtime.wasm", import.meta.url)),
    ]);
    // `@types/emscripten` types `wasmBinary` as `ArrayBuffer`, but the
    // emscripten runtime accepts any ArrayBuffer-like and wraps it through
    // `new Uint8Array(...)` — passing our `Uint8Array` directly avoids
    // slicing-out the buffer range when `resolveWasm` returns a view with
    // a non-zero offset (happens under Node's `fs.readFile`).
    const host = await factory({
        wasmBinary: hostWasm,
    });
    const abi = (await host.loadWebAssemblyModule(runtimeBytes, {
        loadAsync: true,
    }));
    return new Runtime(host, abi);
}
/**
 * A loaded arborium runtime. One per host module. Manages zero or more
 * {@link Grammar}s, each of which can spawn zero or more {@link Session}s.
 */
export class Runtime {
    /** The underlying host module — exposed for consumers that need raw access. */
    host;
    /** Raw ABI exports — exposed for debugging / advanced use. */
    abi;
    /** @internal */
    constructor(host, abi) {
        this.host = host;
        this.abi = abi;
    }
    /** Register a grammar. Returns a {@link Grammar} handle. */
    async loadGrammar(options) {
        if (!options.languageId) {
            throw new ArboriumError("grammar-registration-failed", "loadGrammar: languageId is required (must match the name referenced by injection queries)");
        }
        // Pull wasm bytes + query text concurrently — each can be a URL that
        // needs fetching, and they're independent of each other.
        const [grammarBytes, highlights, injections, locals] = await Promise.all([
            resolveWasm(options.wasm),
            resolveText(options.highlights),
            options.injections === undefined ? "" : resolveText(options.injections),
            options.locals === undefined ? "" : resolveText(options.locals),
        ]);
        const grammarExports = await this.host.loadWebAssemblyModule(grammarBytes, {
            loadAsync: true,
        });
        const languageFn = pickLanguageExport(grammarExports, options.languageExport);
        const langPtr = languageFn();
        if (!langPtr) {
            throw new ArboriumError("grammar-registration-failed", "grammar tree_sitter_* export returned null");
        }
        const [nPtr, nLen] = putUtf8(this.host, options.languageId);
        const [hPtr, hLen] = putUtf8(this.host, highlights);
        const [iPtr, iLen] = putUtf8(this.host, injections);
        const [lPtr, lLen] = putUtf8(this.host, locals);
        let grammarId = 0;
        try {
            grammarId = this.abi.arborium_rt_register_grammar(langPtr, nPtr, nLen, hPtr, hLen, iPtr, iLen, lPtr, lLen);
        }
        finally {
            if (nPtr)
                this.host._free(nPtr);
            if (hPtr)
                this.host._free(hPtr);
            if (iPtr)
                this.host._free(iPtr);
            if (lPtr)
                this.host._free(lPtr);
        }
        if (grammarId === 0) {
            throw new ArboriumError("grammar-registration-failed", "arborium_rt_register_grammar returned 0 (query compile failure, bad language ptr, or empty name?)");
        }
        return new Grammar(this, grammarId, langPtr, options.languageId);
    }
}
/**
 * A registered grammar. Spawn sessions with {@link Grammar.createSession}.
 * Call {@link Grammar.unregister} when done; any sessions still open are torn
 * down as part of unregistration.
 */
export class Grammar {
    runtime;
    id;
    /** The `*const TSLanguage` this grammar owns in shared memory. */
    languagePtr;
    /** Language name the grammar was registered under (injection lookup key). */
    languageId;
    #unregistered = false;
    /** @internal */
    constructor(runtime, id, languagePtr, languageId) {
        this.runtime = runtime;
        this.id = id;
        this.languagePtr = languagePtr;
        this.languageId = languageId;
    }
    createSession() {
        this.#assertLive();
        const sessionId = this.runtime.abi.arborium_rt_create_session(this.id);
        if (sessionId === 0) {
            throw new ArboriumError("session-creation-failed", `arborium_rt_create_session(${this.id}) returned 0`);
        }
        return new Session(this, sessionId);
    }
    unregister() {
        if (this.#unregistered)
            return;
        this.runtime.abi.arborium_rt_unregister_grammar(this.id);
        this.#unregistered = true;
    }
    #assertLive() {
        if (this.#unregistered) {
            throw new ArboriumError("grammar-registration-failed", `grammar ${this.id} has been unregistered`);
        }
    }
}
/**
 * A parser session — a per-document stream of `setText`/`parse` calls.
 * Sessions are cheap; create one per document/viewer. Always {@link Session.free}
 * when done, or call {@link Grammar.unregister} to tear down en masse.
 */
export class Session {
    grammar;
    id;
    #freed = false;
    /** @internal */
    constructor(grammar, id) {
        this.grammar = grammar;
        this.id = id;
    }
    setText(text) {
        this.#assertLive();
        const [ptr, len] = putUtf8(this.grammar.runtime.host, text);
        try {
            this.grammar.runtime.abi.arborium_rt_set_text(this.id, ptr, len);
        }
        finally {
            if (ptr)
                this.grammar.runtime.host._free(ptr);
        }
    }
    /** Raw parse — returns primary-grammar spans + injection points only. */
    parse() {
        this.#assertLive();
        return this.#withJsonOutput("parse-failed", (outPtr, outLen) => this.grammar.runtime.abi.arborium_rt_parse_utf16(this.id, outPtr, outLen), (json) => json.length === 0
            ? { spans: [], injections: [], fuel_used: 0, out_of_fuel: false }
            : JSON.parse(json));
    }
    /**
     * Full highlight pipeline as themed spans: parse + recursive injection
     * resolution + dedup + coalesce + capture→tag mapping, UTF-16 offsets.
     *
     * Returns both the spans and any languages that were referenced by injection
     * queries but not loaded. The caller can check `missingInjections` and decide
     * whether to load those grammars and retry.
     */
    highlightToSpans(options = {}) {
        this.#assertLive();
        const depth = options.maxInjectionDepth ?? 3;
        const result = this.#withJsonOutput("highlight-failed", (outPtr, outLen) => this.grammar.runtime.abi.arborium_rt_highlight_to_spans_utf16(this.id, depth, outPtr, outLen), (json) => {
            if (json.length === 0) {
                return {
                    spans: [],
                    missing_injections: [],
                    out_of_fuel_languages: [],
                    fuel_used: 0,
                    parse_fuel_used: 0,
                };
            }
            return JSON.parse(json);
        });
        return {
            spans: result.spans,
            missingInjections: result.missing_injections,
            outOfFuelLanguages: result.out_of_fuel_languages,
            fuelUsed: result.fuel_used,
            parseFuelUsed: result.parse_fuel_used,
        };
    }
    /**
     * Full highlight pipeline rendered straight to HTML. Matches
     * `arborium_highlight::spans_to_html` output byte-for-byte for the same
     * format + source.
     *
     * Returns both the HTML and any languages that were referenced by injection
     * queries but not loaded. The caller can check `missingInjections` and decide
     * whether to load those grammars and retry.
     */
    highlightToHtml(options = {}) {
        this.#assertLive();
        const depth = options.maxInjectionDepth ?? 3;
        const format = options.format ?? { kind: "custom-elements" };
        const { host } = this.grammar.runtime;
        const { code, prefix } = encodeHtmlFormat(format);
        const [prefixPtr, prefixLen] = putUtf8(host, prefix);
        try {
            const result = this.#withJsonOutput("highlight-failed", (outPtr, outLen) => this.grammar.runtime.abi.arborium_rt_highlight_to_html(this.id, depth, code, prefixPtr, prefixLen, outPtr, outLen), (json) => {
                if (json.length === 0) {
                    return {
                        html: "",
                        missing_injections: [],
                        out_of_fuel_languages: [],
                        fuel_used: 0,
                        parse_fuel_used: 0,
                    };
                }
                return JSON.parse(json);
            });
            return {
                html: result.html,
                missingInjections: result.missing_injections,
                outOfFuelLanguages: result.out_of_fuel_languages,
                fuelUsed: result.fuel_used,
                parseFuelUsed: result.parse_fuel_used,
            };
        }
        finally {
            if (prefixPtr)
                host._free(prefixPtr);
        }
    }
    cancel() {
        this.#assertLive();
        this.grammar.runtime.abi.arborium_rt_cancel(this.id);
    }
    free() {
        if (this.#freed)
            return;
        this.grammar.runtime.abi.arborium_rt_free_session(this.id);
        this.#freed = true;
    }
    #assertLive() {
        if (this.#freed) {
            throw new ArboriumError("session-creation-failed", `session ${this.id} has been freed`);
        }
    }
    /**
     * Shared plumbing for the three ABI entry points that write a
     * (ptr, len) tuple of output into caller-allocated `u32` slots. Calls
     * `invoke`, reads the resulting buffer, hands it to `decode`, and
     * always frees the output buffer + scratch slots.
     */
    #withJsonOutput(errorKind, invoke, decode) {
        const { host, abi } = this.grammar.runtime;
        const outPtrSlot = host._malloc(4);
        const outLenSlot = host._malloc(4);
        try {
            const rc = invoke(outPtrSlot, outLenSlot);
            if (rc !== 0) {
                throw new ArboriumError(errorKind, `arborium_rt call returned status ${rc}`);
            }
            const ptr = host.getValue(outPtrSlot, "i32");
            const len = host.getValue(outLenSlot, "i32");
            if (len === 0) {
                return decode("");
            }
            try {
                return decode(readUtf8(host, ptr, len));
            }
            finally {
                abi.arborium_rt_free(ptr, len);
            }
        }
        finally {
            host._free(outPtrSlot);
            host._free(outLenSlot);
        }
    }
}
// ---------------------------------------------------------------------------
// internals
// ---------------------------------------------------------------------------
/**
 * Dynamically import the bundled host-module factory. Resolves relative to
 * the compiled `dist/runtime.js`, so the sibling `dist/host/web-tree-sitter.mjs`
 * (staged by `arborium-rt stage`) is reached at runtime. Bundlers
 * (Vite, webpack, esbuild) trace the literal specifier and ship the asset
 * alongside the consumer's build.
 */
async function loadBundledHostModuleFactory() {
    // @ts-expect-error — resolves from dist/ at runtime; no sibling exists under src/.
    const mod = (await import("./host/web-tree-sitter.mjs"));
    return mod.default;
}
function pickLanguageExport(exports, name) {
    if (name !== undefined) {
        const fn = exports[name];
        if (typeof fn !== "function") {
            throw new ArboriumError("grammar-language-export-missing", `grammar module has no function export named ${JSON.stringify(name)}`);
        }
        return fn;
    }
    const candidates = Object.keys(exports).filter((k) => k.startsWith("tree_sitter_") && typeof exports[k] === "function");
    if (candidates.length === 0) {
        throw new ArboriumError("grammar-language-export-missing", "grammar module has no function export starting with tree_sitter_");
    }
    if (candidates.length > 1) {
        throw new ArboriumError("grammar-language-export-missing", `grammar module has multiple tree_sitter_* exports: ${candidates.join(", ")}. Pass options.languageExport to disambiguate.`);
    }
    // biome-ignore lint/style/noNonNullAssertion: candidates[0] is defined (we just checked length === 1).
    return exports[candidates[0]];
}
/** Translate a structured {@link HtmlFormat} into the `(code, prefix)` pair
 *  the ABI expects. The integer codes must stay in sync with `decode_format`
 *  in `src/highlight.rs`. */
function encodeHtmlFormat(format) {
    switch (format.kind) {
        case "custom-elements":
            return { code: 0, prefix: "" };
        case "custom-elements-with-prefix":
            return { code: 1, prefix: format.prefix };
        case "class-names":
            return { code: 2, prefix: "" };
        case "class-names-with-prefix":
            return { code: 3, prefix: format.prefix };
    }
}
//# sourceMappingURL=runtime.js.map