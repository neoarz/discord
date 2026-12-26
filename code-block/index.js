'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { CodeBlockAnsi } from './code-block-ansi.js';
const ALIASES = {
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
let runtime;
const grammars = new Map();
/** Discord's highlighter. It is large, so it loads with the first code block. */
async function loadRuntime() {
    const { GRAMMARS, loadArboriumRuntime } = await import('../highlighter/index.js');
    const loaded = await loadArboriumRuntime();
    const options = new Map(Object.entries(GRAMMARS));
    return async (language) => {
        const found = options.get(language);
        return found ? loaded.loadGrammar(found) : null;
    };
}
function loadGrammar(language) {
    let grammar = grammars.get(language);
    if (!grammar) {
        runtime ??= loadRuntime();
        grammar = runtime.then((load) => load(language));
        grammars.set(language, grammar);
    }
    return grammar;
}
/** Colored HTML, or null when Discord does not know the language. */
async function highlight(code, language) {
    const name = language.toLowerCase();
    const grammar = await loadGrammar(ALIASES[name] ?? name);
    if (!grammar)
        return null;
    const run = () => {
        const session = grammar.createSession();
        try {
            session.setText(`${code}\n`);
            return session.highlightToHtml();
        }
        finally {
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
const isColored = (code) => code.length <= MAX_LENGTH && code.split('\n').every((line) => line.length <= MAX_LINE_LENGTH);
/** Discord's coloring, for code that is not in a CodeBlock. */
export function useHighlight(code, language) {
    const [result, setResult] = useState();
    const isHighlighted = language !== undefined && isColored(code);
    const isPending = isHighlighted && result?.code !== code;
    useEffect(() => {
        if (language === undefined || !isHighlighted)
            return;
        let isCurrent = true;
        highlight(code, language).then((html) => isCurrent && setResult({ code, html }), (error) => {
            console.error('Could not load the highlighter for code blocks.', error);
            if (isCurrent)
                setResult({ code, html: null, isFailed: true });
        });
        return () => {
            isCurrent = false;
        };
    }, [code, language, isHighlighted]);
    return { html: (isHighlighted && !isPending && result?.html) || undefined, isPending, isFailed: !isPending && result?.isFailed === true };
}
export function CodeBlock({ children, language, hovered, className }) {
    const isAnsi = language?.toLowerCase() === 'ansi';
    const { html, isPending, isFailed } = useHighlight(children, isAnsi ? undefined : language);
    const codeClass = cn('dc-scrollbar block overflow-x-auto font-dc-mono rounded-[4px] border border-dc-border-normal bg-dc-background-code p-[0.5em] text-[14px]/[18px] whitespace-pre-wrap text-dc-text-code', language && `language-${language.toLowerCase()}`);
    return (_jsx("pre", { className: cn('mt-1.5 max-w-[90%] font-dc-mono text-[12px]/[16px] whitespace-pre-wrap', className), children: _jsxs("div", { className: "group/code relative max-w-[50vw]", children: [_jsx(CopyButton, { text: children, className: cn('absolute top-2 right-1 group-hover/code:block', !hovered && 'hidden') }), html ? (_jsx("code", { className: codeClass, dangerouslySetInnerHTML: { __html: html } })) : (_jsx("code", { className: codeClass, "data-discord-pending": isPending || undefined, "data-discord-failed": isFailed || undefined, children: isAnsi ? _jsx(CodeBlockAnsi, { text: children }) : children }))] }) }));
}
const COPIED_MS = 2000;
function CopyButton({ text, className }) {
    const [isCopied, setIsCopied] = useState(false);
    async function copy() {
        try {
            await navigator.clipboard.writeText(text);
        }
        catch {
            return;
        }
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), COPIED_MS);
    }
    return (_jsx("button", { type: "button", "aria-label": "Copy", className: cn('z-1 text-dc-text', className), onClick: () => void copy(), children: _jsx(Icon, { name: isCopied ? 'checkmark-large' : 'copy', size: 16 }) }));
}
