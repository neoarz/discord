/**
 * Every bundled grammar keyed by language id. Entries ship eagerly —
 * each is a handful of bytes of metadata plus `URL`s pointing at the
 * per-grammar `.wasm` and `.scm` assets sitting under `./grammars/`.
 * The actual bytes are only fetched when `loadGrammar` is called.
 */
export declare const GRAMMARS: {
    readonly ada: {
        readonly languageId: "ada";
        readonly languageExport: "tree_sitter_ada";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly locals: URL;
    };
    readonly agda: {
        readonly languageId: "agda";
        readonly languageExport: "tree_sitter_agda";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly asciidoc: {
        readonly languageId: "asciidoc";
        readonly languageExport: "tree_sitter_asciidoc";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly asm: {
        readonly languageId: "asm";
        readonly languageExport: "tree_sitter_asm";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly awk: {
        readonly languageId: "awk";
        readonly languageExport: "tree_sitter_awk";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly bash: {
        readonly languageId: "bash";
        readonly languageExport: "tree_sitter_bash";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly batch: {
        readonly languageId: "batch";
        readonly languageExport: "tree_sitter_batch";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly c: {
        readonly languageId: "c";
        readonly languageExport: "tree_sitter_c";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly "c-sharp": {
        readonly languageId: "c-sharp";
        readonly languageExport: "tree_sitter_c_sharp";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly caddy: {
        readonly languageId: "caddy";
        readonly languageExport: "tree_sitter_caddy";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly capnp: {
        readonly languageId: "capnp";
        readonly languageExport: "tree_sitter_capnp";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
        readonly locals: URL;
    };
    readonly cedar: {
        readonly languageId: "cedar";
        readonly languageExport: "tree_sitter_cedar";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly cedarschema: {
        readonly languageId: "cedarschema";
        readonly languageExport: "tree_sitter_cedarschema";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly clojure: {
        readonly languageId: "clojure";
        readonly languageExport: "tree_sitter_clojure";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly cmake: {
        readonly languageId: "cmake";
        readonly languageExport: "tree_sitter_cmake";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly commonlisp: {
        readonly languageId: "commonlisp";
        readonly languageExport: "tree_sitter_commonlisp";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly cpp: {
        readonly languageId: "cpp";
        readonly languageExport: "tree_sitter_cpp";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly css: {
        readonly languageId: "css";
        readonly languageExport: "tree_sitter_css";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly d: {
        readonly languageId: "d";
        readonly languageExport: "tree_sitter_d";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly dart: {
        readonly languageId: "dart";
        readonly languageExport: "tree_sitter_dart";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly devicetree: {
        readonly languageId: "devicetree";
        readonly languageExport: "tree_sitter_devicetree";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly diff: {
        readonly languageId: "diff";
        readonly languageExport: "tree_sitter_diff";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly dockerfile: {
        readonly languageId: "dockerfile";
        readonly languageExport: "tree_sitter_dockerfile";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly dot: {
        readonly languageId: "dot";
        readonly languageExport: "tree_sitter_dot";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly elisp: {
        readonly languageId: "elisp";
        readonly languageExport: "tree_sitter_elisp";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly elixir: {
        readonly languageId: "elixir";
        readonly languageExport: "tree_sitter_elixir";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly elm: {
        readonly languageId: "elm";
        readonly languageExport: "tree_sitter_elm";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
        readonly locals: URL;
    };
    readonly erlang: {
        readonly languageId: "erlang";
        readonly languageExport: "tree_sitter_erlang";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly fish: {
        readonly languageId: "fish";
        readonly languageExport: "tree_sitter_fish";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly fsharp: {
        readonly languageId: "fsharp";
        readonly languageExport: "tree_sitter_fsharp";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
        readonly locals: URL;
    };
    readonly gleam: {
        readonly languageId: "gleam";
        readonly languageExport: "tree_sitter_gleam";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
        readonly locals: URL;
    };
    readonly glsl: {
        readonly languageId: "glsl";
        readonly languageExport: "tree_sitter_glsl";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly go: {
        readonly languageId: "go";
        readonly languageExport: "tree_sitter_go";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly graphql: {
        readonly languageId: "graphql";
        readonly languageExport: "tree_sitter_graphql";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly groovy: {
        readonly languageId: "groovy";
        readonly languageExport: "tree_sitter_groovy";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly haskell: {
        readonly languageId: "haskell";
        readonly languageExport: "tree_sitter_haskell";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
        readonly locals: URL;
    };
    readonly hcl: {
        readonly languageId: "hcl";
        readonly languageExport: "tree_sitter_hcl";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly hlsl: {
        readonly languageId: "hlsl";
        readonly languageExport: "tree_sitter_hlsl";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly html: {
        readonly languageId: "html";
        readonly languageExport: "tree_sitter_html";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly idris: {
        readonly languageId: "idris";
        readonly languageExport: "tree_sitter_idris";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly ini: {
        readonly languageId: "ini";
        readonly languageExport: "tree_sitter_ini";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly java: {
        readonly languageId: "java";
        readonly languageExport: "tree_sitter_java";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly javascript: {
        readonly languageId: "javascript";
        readonly languageExport: "tree_sitter_javascript";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
        readonly locals: URL;
    };
    readonly jinja2: {
        readonly languageId: "jinja2";
        readonly languageExport: "tree_sitter_jinja2";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly jq: {
        readonly languageId: "jq";
        readonly languageExport: "tree_sitter_jq";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly json: {
        readonly languageId: "json";
        readonly languageExport: "tree_sitter_json";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly julia: {
        readonly languageId: "julia";
        readonly languageExport: "tree_sitter_julia";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly kotlin: {
        readonly languageId: "kotlin";
        readonly languageExport: "tree_sitter_kotlin";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly lean: {
        readonly languageId: "lean";
        readonly languageExport: "tree_sitter_lean";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly lua: {
        readonly languageId: "lua";
        readonly languageExport: "tree_sitter_lua";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
        readonly locals: URL;
    };
    readonly luau: {
        readonly languageId: "luau";
        readonly languageExport: "tree_sitter_luau";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
        readonly locals: URL;
    };
    readonly markdown: {
        readonly languageId: "markdown";
        readonly languageExport: "tree_sitter_markdown";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly markdown_inline: {
        readonly languageId: "markdown_inline";
        readonly languageExport: "tree_sitter_markdown_inline";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly matlab: {
        readonly languageId: "matlab";
        readonly languageExport: "tree_sitter_matlab";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly meson: {
        readonly languageId: "meson";
        readonly languageExport: "tree_sitter_meson";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly ninja: {
        readonly languageId: "ninja";
        readonly languageExport: "tree_sitter_ninja";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly nix: {
        readonly languageId: "nix";
        readonly languageExport: "tree_sitter_nix";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
        readonly locals: URL;
    };
    readonly objc: {
        readonly languageId: "objc";
        readonly languageExport: "tree_sitter_objc";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
        readonly locals: URL;
    };
    readonly ocaml: {
        readonly languageId: "ocaml";
        readonly languageExport: "tree_sitter_ocaml";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly locals: URL;
    };
    readonly perl: {
        readonly languageId: "perl";
        readonly languageExport: "tree_sitter_perl";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly php: {
        readonly languageId: "php";
        readonly languageExport: "tree_sitter_php";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly postscript: {
        readonly languageId: "postscript";
        readonly languageExport: "tree_sitter_postscript";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly powershell: {
        readonly languageId: "powershell";
        readonly languageExport: "tree_sitter_powershell";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly prolog: {
        readonly languageId: "prolog";
        readonly languageExport: "tree_sitter_prolog";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly python: {
        readonly languageId: "python";
        readonly languageExport: "tree_sitter_python";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly query: {
        readonly languageId: "query";
        readonly languageExport: "tree_sitter_query";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly r: {
        readonly languageId: "r";
        readonly languageExport: "tree_sitter_r";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly locals: URL;
    };
    readonly rego: {
        readonly languageId: "rego";
        readonly languageExport: "tree_sitter_rego";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly locals: URL;
    };
    readonly rescript: {
        readonly languageId: "rescript";
        readonly languageExport: "tree_sitter_rescript";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
        readonly locals: URL;
    };
    readonly ron: {
        readonly languageId: "ron";
        readonly languageExport: "tree_sitter_ron";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly ruby: {
        readonly languageId: "ruby";
        readonly languageExport: "tree_sitter_ruby";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly rust: {
        readonly languageId: "rust";
        readonly languageExport: "tree_sitter_rust_orchard";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly scala: {
        readonly languageId: "scala";
        readonly languageExport: "tree_sitter_scala";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly locals: URL;
    };
    readonly scheme: {
        readonly languageId: "scheme";
        readonly languageExport: "tree_sitter_scheme";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly scss: {
        readonly languageId: "scss";
        readonly languageExport: "tree_sitter_scss";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly solidity: {
        readonly languageId: "solidity";
        readonly languageExport: "tree_sitter_solidity";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly locals: URL;
    };
    readonly sparql: {
        readonly languageId: "sparql";
        readonly languageExport: "tree_sitter_sparql";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly sql: {
        readonly languageId: "sql";
        readonly languageExport: "tree_sitter_sql";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly "ssh-config": {
        readonly languageId: "ssh-config";
        readonly languageExport: "tree_sitter_ssh_config";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly starlark: {
        readonly languageId: "starlark";
        readonly languageExport: "tree_sitter_starlark";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
        readonly locals: URL;
    };
    readonly styx: {
        readonly languageId: "styx";
        readonly languageExport: "tree_sitter_styx";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly svelte: {
        readonly languageId: "svelte";
        readonly languageExport: "tree_sitter_svelte";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
        readonly locals: URL;
    };
    readonly swift: {
        readonly languageId: "swift";
        readonly languageExport: "tree_sitter_swift";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
        readonly locals: URL;
    };
    readonly textproto: {
        readonly languageId: "textproto";
        readonly languageExport: "tree_sitter_textproto";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly thrift: {
        readonly languageId: "thrift";
        readonly languageExport: "tree_sitter_thrift";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
        readonly locals: URL;
    };
    readonly tlaplus: {
        readonly languageId: "tlaplus";
        readonly languageExport: "tree_sitter_tlaplus";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly locals: URL;
    };
    readonly toml: {
        readonly languageId: "toml";
        readonly languageExport: "tree_sitter_toml";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly tsx: {
        readonly languageId: "tsx";
        readonly languageExport: "tree_sitter_tsx";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly locals: URL;
    };
    readonly typescript: {
        readonly languageId: "typescript";
        readonly languageExport: "tree_sitter_typescript";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly locals: URL;
    };
    readonly typst: {
        readonly languageId: "typst";
        readonly languageExport: "tree_sitter_typst";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly verilog: {
        readonly languageId: "verilog";
        readonly languageExport: "tree_sitter_verilog";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly vhdl: {
        readonly languageId: "vhdl";
        readonly languageExport: "tree_sitter_vhdl";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly vim: {
        readonly languageId: "vim";
        readonly languageExport: "tree_sitter_vim";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly vue: {
        readonly languageId: "vue";
        readonly languageExport: "tree_sitter_vue";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly wit: {
        readonly languageId: "wit";
        readonly languageExport: "tree_sitter_wit";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly x86asm: {
        readonly languageId: "x86asm";
        readonly languageExport: "tree_sitter_x86asm";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly xml: {
        readonly languageId: "xml";
        readonly languageExport: "tree_sitter_xml";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly yaml: {
        readonly languageId: "yaml";
        readonly languageExport: "tree_sitter_yaml";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly yuri: {
        readonly languageId: "yuri";
        readonly languageExport: "tree_sitter_yuri";
        readonly wasm: URL;
        readonly highlights: URL;
    };
    readonly zig: {
        readonly languageId: "zig";
        readonly languageExport: "tree_sitter_zig";
        readonly wasm: URL;
        readonly highlights: URL;
        readonly injections: URL;
    };
    readonly zsh: {
        readonly languageId: "zsh";
        readonly languageExport: "tree_sitter_zsh";
        readonly wasm: URL;
        readonly highlights: URL;
    };
};
/** Synonym for callers that want the package shape without the const narrowing. */
export type BundledGrammarId = keyof typeof GRAMMARS;
//# sourceMappingURL=grammars.d.ts.map