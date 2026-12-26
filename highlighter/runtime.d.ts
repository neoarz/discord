import { type HostModule, type RuntimeAbi, type WasmSource } from "./abi.js";
import type { HtmlFormat, ThemedSpan, Utf16ParseResult } from "./types.js";
/**
 * Load the host wasm and the arborium-rt SIDE_MODULE into it. Both assets ship
 * inside this package (`dist/host/` and `dist/runtime/`) and are resolved
 * relative to the compiled module — bundlers trace the specifiers, Node
 * resolves them directly. Host + SIDE_MODULE are versioned together at
 * publish time, so no runtime version check is performed.
 */
export declare function loadArboriumRuntime(): Promise<Runtime>;
/** Options for {@link Runtime.loadGrammar}. */
export interface LoadGrammarOptions {
    /** Bytes / URL of `tree-sitter-<lang>.wasm` (SIDE_MODULE=2). */
    wasm: WasmSource;
    /**
     * Language name used to resolve injections — the string that appears in
     * other grammars' `injections.scm` as `@injection.language`. Must be
     * non-empty; the runtime rejects registrations with empty names.
     *
     * When feeding an {@link ArboriumGrammarPackage}, prefer `languageId`
     * from the package directly — the structural assignability makes this
     * field flow through without a manual map.
     */
    languageId: string;
    /**
     * `highlights.scm` content — either the text itself or a URL pointing
     * at it. Required; a grammar with no highlights is useless. Bundled
     * grammars expose this as `new URL('./.../highlights.scm', import.meta.url)`.
     */
    highlights: string | URL;
    /** `injections.scm`, if the grammar supports language injection. */
    injections?: string | URL;
    /** `locals.scm`, if the grammar uses local-scope queries. */
    locals?: string | URL;
    /**
     * Name of the grammar's `tree_sitter_<lang>()` export. If omitted, the
     * loader auto-detects by scanning the module's exports for a single
     * function starting with `tree_sitter_`.
     */
    languageExport?: string;
}
/**
 * Stable shape for each entry in the bundled `GRAMMARS` map exported from
 * `@discord/arborium-rt/grammars`. Any object matching this interface is
 * structurally assignable to {@link LoadGrammarOptions}, so it can be
 * handed straight to {@link Runtime.loadGrammar}.
 *
 * Asset fields (`wasm`, `highlights`, `injections`, `locals`) are URLs
 * pointing at the per-grammar files shipped inside this package — they're
 * fetched lazily when `loadGrammar` runs, so listing every grammar in the
 * map costs only a few bytes of eager metadata per language.
 */
export interface ArboriumGrammarPackage {
    /** Grammar id from `arborium.yaml` (e.g. `"json"`, `"typescript"`). */
    languageId: string;
    /** Symbol the grammar wasm exports (always `"tree_sitter_<languageId>"`). */
    languageExport: string;
    /** URL to the grammar SIDE_MODULE wasm, resolved against the grammars module. */
    wasm: URL;
    /** URL to the flattened `highlights.scm` (prepend chain + own). */
    highlights: URL;
    /** URL to the flattened `injections.scm`, if the grammar defines one. */
    injections?: URL;
    /** URL to the flattened `locals.scm`, if the grammar defines one. */
    locals?: URL;
}
/** Options shared by the highlight-pipeline entry points on {@link Session}. */
export interface HighlightOptions {
    /**
     * How deep to follow language injections. `0` disables recursion —
     * only the primary grammar's captures are considered. The runtime
     * caps this at 32 internally regardless of what you pass.
     *
     * Defaults to `3`, matching `arborium_highlight::HighlightConfig`.
     */
    maxInjectionDepth?: number;
}
/** Options for {@link Session.highlightToHtml}. Adds an output-format selector. */
export interface HighlightToHtmlOptions extends HighlightOptions {
    /** HTML markup style. Defaults to `{ kind: 'custom-elements' }`. */
    format?: HtmlFormat;
}
/** Result from {@link Session.highlightToSpans} including any missing injection grammars. */
export interface HighlightSpansResult {
    /** The themed spans with UTF-16 offsets. */
    spans: ThemedSpan[];
    /**
     * Languages referenced by injection queries but not loaded in the registry.
     * If non-empty, the caller may want to load these grammars and retry.
     */
    missingInjections: string[];
    /**
     * Language names whose highlighting is incomplete because this call ran
     * out of *fuel* — a fixed allowance of tree-sitter work, enforced inside
     * the parser's and the QueryCursor's hot loops and shared by every parse
     * and query the call runs: the primary grammar's and every injected
     * block's. A language lands here because its query was cut off mid-run,
     * because its parse was abandoned (leaving nothing to highlight for it),
     * or because it sat in an injected block reached after the pool was
     * already drained and was skipped. Empty when the whole document fit in
     * budget; when non-empty, `spans` holds whatever was resolved before the
     * pool ran dry — partial output. If the primary grammar's own parse ran
     * out, that is no spans at all, with the primary language listed here.
     *
     * Fuel rather than elapsed time means the cutoff is deterministic: the
     * same document always highlights the same way, whether the CPU is idle
     * or the tab is throttled in the background.
     *
     * The list is per-language because injections highlight independently:
     * highlighting markdown that injects a kotlin code block can produce
     * `["kotlin"]` (kotlin's chain-bomb-shaped query burned the pool) while
     * the markdown frame around it completed normally. Use the language to
     * tag metrics, render a per-grammar "interrupted" badge, or fall back to
     * an alternate highlighter only for the affected language.
     *
     * Sorted, deduplicated.
     */
    outOfFuelLanguages: string[];
    /**
     * Fuel this call consumed, summed across every parse and query — the
     * primary grammar's (including its parse, run earlier by
     * {@link Session.setText}) and every injected block's. Deterministic for
     * a given document, so it doubles as a cost metric: track the
     * distribution to see how much headroom real traffic leaves before the
     * cap bites.
     */
    fuelUsed: number;
    /**
     * The part of {@link HighlightSpansResult.fuelUsed} spent parsing; the
     * rest went to queries.
     */
    parseFuelUsed: number;
}
/** Result from {@link Session.highlightToHtml} including any missing injection grammars. */
export interface HighlightHtmlResult {
    /** The rendered HTML string. */
    html: string;
    /**
     * Languages referenced by injection queries but not loaded in the registry.
     * If non-empty, the caller may want to load these grammars and retry.
     */
    missingInjections: string[];
    /** See {@link HighlightSpansResult.outOfFuelLanguages}. */
    outOfFuelLanguages: string[];
    /** See {@link HighlightSpansResult.fuelUsed}. */
    fuelUsed: number;
    /** See {@link HighlightSpansResult.parseFuelUsed}. */
    parseFuelUsed: number;
}
/**
 * A loaded arborium runtime. One per host module. Manages zero or more
 * {@link Grammar}s, each of which can spawn zero or more {@link Session}s.
 */
export declare class Runtime {
    /** The underlying host module — exposed for consumers that need raw access. */
    readonly host: HostModule;
    /** Raw ABI exports — exposed for debugging / advanced use. */
    readonly abi: RuntimeAbi;
    /** @internal */
    constructor(host: HostModule, abi: RuntimeAbi);
    /** Register a grammar. Returns a {@link Grammar} handle. */
    loadGrammar(options: LoadGrammarOptions): Promise<Grammar>;
}
/**
 * A registered grammar. Spawn sessions with {@link Grammar.createSession}.
 * Call {@link Grammar.unregister} when done; any sessions still open are torn
 * down as part of unregistration.
 */
export declare class Grammar {
    #private;
    readonly runtime: Runtime;
    readonly id: number;
    /** The `*const TSLanguage` this grammar owns in shared memory. */
    readonly languagePtr: number;
    /** Language name the grammar was registered under (injection lookup key). */
    readonly languageId: string;
    /** @internal */
    constructor(runtime: Runtime, id: number, languagePtr: number, languageId: string);
    createSession(): Session;
    unregister(): void;
}
/**
 * A parser session — a per-document stream of `setText`/`parse` calls.
 * Sessions are cheap; create one per document/viewer. Always {@link Session.free}
 * when done, or call {@link Grammar.unregister} to tear down en masse.
 */
export declare class Session {
    #private;
    readonly grammar: Grammar;
    readonly id: number;
    /** @internal */
    constructor(grammar: Grammar, id: number);
    setText(text: string): void;
    /** Raw parse — returns primary-grammar spans + injection points only. */
    parse(): Utf16ParseResult;
    /**
     * Full highlight pipeline as themed spans: parse + recursive injection
     * resolution + dedup + coalesce + capture→tag mapping, UTF-16 offsets.
     *
     * Returns both the spans and any languages that were referenced by injection
     * queries but not loaded. The caller can check `missingInjections` and decide
     * whether to load those grammars and retry.
     */
    highlightToSpans(options?: HighlightOptions): HighlightSpansResult;
    /**
     * Full highlight pipeline rendered straight to HTML. Matches
     * `arborium_highlight::spans_to_html` output byte-for-byte for the same
     * format + source.
     *
     * Returns both the HTML and any languages that were referenced by injection
     * queries but not loaded. The caller can check `missingInjections` and decide
     * whether to load those grammars and retry.
     */
    highlightToHtml(options?: HighlightToHtmlOptions): HighlightHtmlResult;
    cancel(): void;
    free(): void;
}
//# sourceMappingURL=runtime.d.ts.map