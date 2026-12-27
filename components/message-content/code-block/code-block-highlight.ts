import type { Grammar } from '@discord/arborium-rt-wasm';

const ALIASES: Readonly<Record<string, string>> = {
  h: 'cpp', hpp: 'cpp', cc: 'cpp', cxx: 'cpp', 'c++': 'cpp', hxx: 'cpp', 'h++': 'cpp', hh: 'cpp', arduino: 'cpp',
  js: 'javascript', node: 'javascript', mjs: 'javascript', cjs: 'javascript', jsx: 'javascript', 'node-repl': 'javascript',
  ts: 'typescript', mts: 'typescript', cts: 'typescript', rs: 'rust', cs: 'c-sharp', csharp: 'c-sharp', 'c#': 'c-sharp',
  yml: 'yaml', docker: 'dockerfile', gql: 'graphql', jsonc: 'json', md: 'markdown', mkdown: 'markdown', mkd: 'markdown',
  hbs: 'html', htm: 'html', xhtml: 'html', handlebars: 'html', 'html.hbs': 'html', 'html.handlebars': 'html', htmlbars: 'html', erb: 'html', twig: 'html', craftcms: 'html',
  xsl: 'xml', rss: 'xml', atom: 'xml', xsd: 'xml', plist: 'xml', svg: 'xml', mathml: 'xml', xjb: 'xml', wsf: 'xml', less: 'css',
  kt: 'kotlin', kts: 'kotlin', pl: 'perl', pm: 'perl', ps: 'powershell', ps1: 'powershell', psm1: 'powershell', psd1: 'powershell', pwsh: 'powershell',
  tf: 'hcl', tfvars: 'hcl', sh: 'bash', shell: 'bash', console: 'bash', shellsession: 'bash', ex: 'elixir', exs: 'elixir', erl: 'erlang', 'erlang-repl': 'erlang',
  hs: 'haskell', fs: 'fsharp', 'f#': 'fsharp', ml: 'ocaml', mli: 'ocaml', sml: 'ocaml', re: 'rescript', reasonml: 'rescript', scm: 'scheme', rkt: 'scheme',
  clj: 'clojure', edn: 'clojure', 'clojure-repl': 'clojure', rb: 'ruby', cr: 'ruby', crystal: 'ruby', gemspec: 'ruby', podspec: 'ruby', irb: 'ruby', thor: 'ruby',
  v: 'verilog', sv: 'verilog', svh: 'verilog', objectivec: 'objc', mm: 'objc', 'obj-c': 'objc', 'obj-c++': 'objc', 'objective-c++': 'objc',
  dos: 'batch', bat: 'batch', cmd: 'batch', lisp: 'commonlisp', capnproto: 'capnp', dts: 'devicetree', adoc: 'asciidoc', patch: 'diff', golang: 'go',
  jinja: 'jinja2', django: 'jinja2', jsp: 'java', nixos: 'nix', arm: 'asm', mips: 'asm', armasm: 'asm', mipsasm: 'asm', avrasm: 'asm',
  pgsql: 'sql', postgres: 'sql', postgresql: 'sql', n1ql: 'sql', gradle: 'groovy', 'php-template': 'php', 'cmake.in': 'cmake',
  py: 'python', gyp: 'python', ipython: 'python', 'python-repl': 'python', pycon: 'python', 'julia-repl': 'julia', jldoctest: 'julia',
};

type LoadGrammar = (language: string) => Promise<Grammar | null>;

let runtime: Promise<LoadGrammar> | undefined;
const grammars = new Map<string, Promise<Grammar | null>>();

/** Discord's highlighter. It is large, so it loads with the first code block. */
async function loadRuntime(): Promise<LoadGrammar> {
  const { GRAMMARS, loadArboriumRuntime } = await import('@discord/arborium-rt-wasm');
  const loaded = await loadArboriumRuntime();
  const options = new Map(Object.entries(GRAMMARS));
  return async (language) => {
    const found = options.get(language);
    return found ? loaded.loadGrammar(found) : null;
  };
}

function loadGrammar(language: string): Promise<Grammar | null> {
  let grammar = grammars.get(language);
  if (!grammar) {
    runtime ??= loadRuntime();
    grammar = runtime.then((load) => load(language));
    grammars.set(language, grammar);
  }
  return grammar;
}

export function languageName(language: string): string {
  const name = language.toLowerCase();
  return ALIASES[name] ?? name;
}

/** Colored HTML, or null when Discord does not know the language. */
export async function highlight(code: string, language: string): Promise<string | null> {
  const grammar = await loadGrammar(languageName(language));
  if (!grammar) return null;
  const run = () => {
    const session = grammar.createSession();
    try {
      session.setText(`${code}\n`);
      return session.highlightToHtml();
    } finally {
      session.free();
    }
  };
  let result = run();
  if (result.missingInjections.length > 0) {
    await Promise.all(result.missingInjections.map(loadGrammar));
    result = run();
  }
  return result.html.replace(/\n+$/, '');
}

/** Discord leaves long code and long lines without color. */
const MAX_LENGTH = 10_000;
const MAX_LINE_LENGTH = 1_000;
export const isColored = (code: string) => code.length <= MAX_LENGTH && code.split('\n').every((line) => line.length <= MAX_LINE_LENGTH);
