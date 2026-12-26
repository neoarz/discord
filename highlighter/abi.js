// Low-level types + helpers for the arborium-rt ABI surface.
//
// Every `arborium_rt_*` symbol exported from the runtime SIDE_MODULE is
// described here as a TypeScript function signature (RuntimeAbi). Callers
// shouldn't use these directly — the Runtime/Grammar/Session classes wrap
// them — but the types are exported for consumers that need to bypass the
// wrapper.
/// <reference types="emscripten" />
import { readLocalWasm } from "./wasm-loader.browser.js";
/**
 * Error shape for the runtime's well-defined failure modes. Thrown by the
 * high-level wrappers; callers that want to discriminate can switch on
 * `.kind`.
 */
export class ArboriumError extends Error {
    kind;
    constructor(kind, message) {
        super(message);
        this.name = "ArboriumError";
        this.kind = kind;
    }
}
// ---------------------------------------------------------------------------
// Memory helpers
// ---------------------------------------------------------------------------
/**
 * Copy a JS string into the shared linear heap as UTF-8. Returns
 * `[ptr, byteLength]`; the caller owns `ptr` and must release it via
 * `Module._free(ptr)`.
 *
 * Returns `[0, 0]` for empty strings — the runtime treats null+0 as an empty
 * query/text, so there's no need to allocate.
 */
export function putUtf8(module, s) {
    if (s.length === 0)
        return [0, 0];
    const bytes = encoder.encode(s);
    const ptr = module._malloc(bytes.length);
    module.HEAPU8.set(bytes, ptr);
    return [ptr, bytes.length];
}
/**
 * Decode a UTF-8 buffer at `[ptr, len]` in shared memory into a JS string.
 * Does NOT free the buffer — the caller decides ownership.
 */
export function readUtf8(module, ptr, len) {
    if (len === 0)
        return "";
    return decoder.decode(module.HEAPU8.subarray(ptr, ptr + len));
}
/** Resolve a {@link WasmSource} to the bytes `loadWebAssemblyModule` expects. */
export async function resolveWasm(source) {
    if (source instanceof URL)
        return fetchAssetBytes(source);
    if (source instanceof Uint8Array)
        return source;
    return new Uint8Array(source);
}
/**
 * Resolve a `string | URL` query source to its UTF-8 text. Strings are
 * returned as-is — useful for callers that hand-assembled `.scm` content.
 * URLs fetch (or read, under Node) and decode.
 */
export async function resolveText(source) {
    if (typeof source === "string")
        return source;
    const bytes = await fetchAssetBytes(source);
    return decoder.decode(bytes);
}
async function fetchAssetBytes(url) {
    // `readLocalWasm` returns bytes for `file:` URLs under Node and `null`
    // otherwise. The browser variant of `#wasm-loader` (selected by the
    // `"browser"` condition in package.json's `imports` field) always
    // returns `null`, so `node:fs/promises` never lands in a browser build.
    const local = await readLocalWasm(url);
    if (local)
        return local;
    const response = await fetch(url);
    if (!response.ok) {
        throw new ArboriumError("asset-fetch-failed", `failed to fetch ${url.href}: ${response.status} ${response.statusText}`);
    }
    return new Uint8Array(await response.arrayBuffer());
}
const encoder = /* @__PURE__ */ new TextEncoder();
const decoder = /* @__PURE__ */ new TextDecoder();
//# sourceMappingURL=abi.js.map