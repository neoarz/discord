'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { cn, copyText } from '../utils.js';
import { Icon } from '../icon/index.js';
import { CodeBlockAnsi } from './code-block-ansi.js';
import { highlight, isColored, languageName } from './code-block-highlight.js';
/** Discord's coloring, for code that is not in a CodeBlock. */
export function useHighlight(code, language) {
    const [result, setResult] = useState();
    const isHighlighted = language !== undefined && isColored(code);
    const current = isHighlighted && result?.code === code && result.language === language ? result : undefined;
    const isPending = isHighlighted && !current;
    useEffect(() => {
        if (language === undefined || !isHighlighted)
            return;
        let isCurrent = true;
        highlight(code, language).then((html) => isCurrent && setResult({ code, language, html }), (error) => {
            console.error('Could not load the highlighter for code blocks.', error);
            if (isCurrent)
                setResult({ code, language, html: null, isFailed: true });
        });
        return () => {
            isCurrent = false;
        };
    }, [code, language, isHighlighted]);
    return { html: current?.html ?? undefined, isPending, isFailed: current?.isFailed === true };
}
export function CodeBlock({ children, language, hovered, className }) {
    const isAnsi = language?.toLowerCase() === 'ansi';
    const { html, isPending, isFailed } = useHighlight(children, isAnsi ? undefined : language);
    const codeClass = cn('dc-scrollbar block overflow-x-auto font-dc-mono rounded-[4px] border border-dc-border-normal bg-dc-background-code p-[0.5em] text-[14px]/[18px] whitespace-pre-wrap text-dc-text-code', language && `language-${languageName(language)}`, html && 'animate-[dc-code-saturate_0.4s_ease-out]');
    return (_jsx("pre", { className: cn('mt-1.5 max-w-[90%] font-dc-mono text-[12px]/[16px] whitespace-pre-wrap', className), children: _jsxs("div", { className: "group/code relative max-w-[50vw]", children: [_jsx(CopyButton, { text: children, className: cn('absolute top-2 right-1 group-hover/code:block', !hovered && 'hidden') }), html ? (_jsx("code", { className: codeClass, dangerouslySetInnerHTML: { __html: html } })) : (_jsx("code", { className: codeClass, "data-discord-pending": isPending || undefined, "data-discord-failed": isFailed || undefined, children: isAnsi ? _jsx(CodeBlockAnsi, { text: children }) : children }))] }) }));
}
const COPIED_MS = 2000;
function CopyButton({ text, className }) {
    const [isCopied, setIsCopied] = useState(false);
    async function copy() {
        try {
            await copyText(text);
        }
        catch {
            return;
        }
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), COPIED_MS);
    }
    return (_jsx("button", { type: "button", "aria-label": "Copy", className: cn('z-1 text-dc-text', className), onClick: () => void copy(), children: _jsx(Icon, { name: isCopied ? 'checkmark-large' : 'copy', size: 16 }) }));
}
