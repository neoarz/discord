/**
 * Read a `file:` URL off the local filesystem. Returns `null` for any other
 * protocol so the caller can fall through to `fetch()`.
 *
 * `fetch(file:)` is unsupported in Node's global fetch as of v22; the
 * generated grammar packages always emit `new URL('./x.wasm',
 * import.meta.url)`, which is `file:` under Node and `http(s):` in
 * browsers.
 */
export declare function readLocalWasm(url: URL): Promise<Uint8Array | null>;
//# sourceMappingURL=wasm-loader.d.ts.map