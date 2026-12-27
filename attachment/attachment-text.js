'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { useHighlight } from '../code-block/index.js';
import { Icon } from '../icon/index.js';
import { Popout } from '../popout/index.js';
import { Spinner } from '../spinner/index.js';
import { Tooltip } from '../tooltip/index.js';
const COLLAPSED_LINES = 6;
const EXPANDED_LINES = 100;
const linesOf = (count) => `${count} ${count === 1 ? 'line' : 'lines'}`;
export function AttachmentText({ name, fileSize, content, language = name.split('.').at(-1), wrap = true, bytesLeft, rendered, flush, defaultExpanded = false, languageMenu, moreMenu, onView }) {
    const [isExpanded, setIsExpanded] = useState(defaultExpanded);
    const lines = content?.split('\n') ?? [];
    const limit = isExpanded ? EXPANDED_LINES : COLLAPSED_LINES;
    const text = lines.slice(0, limit).join('\n');
    const remainder = rest(lines.length - limit, isExpanded, bytesLeft);
    const count = `${bytesLeft ? 'More than ' : ''}${linesOf(lines.length)}`;
    const toggleLabel = `${isExpanded ? 'Collapse' : 'Expand'} (${count})`;
    return (_jsxs("div", { "data-discord-nonvisual": true, className: cn('grid w-full max-w-[50vw] min-w-[302px]', !flush && 'mt-2 [[data-discord-app-components]>[data-discord-nonvisual]+&]:mt-1'), children: [_jsx("div", { className: cn('dc-scrollbar min-h-[118px] overflow-x-hidden overflow-y-auto rounded-t-[8px] border border-dc-border-subtle bg-dc-background-base-lower', isExpanded || rendered ? 'max-h-[500px]' : 'max-h-[126px]'), children: content === undefined ? _jsx("div", { className: "flex h-[116px] items-center justify-center", children: _jsx(Spinner, {}) }) : typeof rendered === 'function' ? rendered(text, remainder) : (rendered ?? _jsx(Code, { text: text + remainder, language: language, wrap: wrap })) }), _jsxs("div", { role: "group", "aria-label": "Plaintext file preview controls", className: "flex min-w-0 items-center rounded-b-[8px] border border-t-0 border-dc-border-subtle bg-dc-background-surface-high p-3 text-dc-text", children: [(isExpanded || lines.length > limit) && (_jsx(Button, { variant: "secondary", size: "md", icon: isExpanded ? 'chevron-small-up' : 'chevron-small-down', label: toggleLabel, className: "mr-2", onClick: () => setIsExpanded(!isExpanded) })), _jsxs("div", { className: "min-w-0", children: [_jsx(Tooltip, { label: `${name} (${fileSize})`, children: _jsx("div", { className: "truncate text-[14px]/[18px]", children: name }) }), _jsx("div", { className: "text-[12px]/[16px] text-dc-text-subtle", children: fileSize })] }), _jsx("div", { className: "min-w-4 flex-[200_0_auto]" }), _jsx(TextControl, { icon: "angle-brackets", label: "Change language", menu: languageMenu, side: "left" }), content !== undefined && _jsx(TextControl, { icon: "maximize", label: "View whole file", className: "ml-4", onClick: onView }), _jsx(TextControl, { icon: "more-horizontal", label: "More", menu: moreMenu, side: "top", className: "mr-1 ml-4" })] })] }));
}
function rest(lineCount, isExpanded, bytesLeft) {
    if (bytesLeft)
        return `... (${bytesLeft} left)`;
    return isExpanded && lineCount > 0 ? `\n... (${linesOf(lineCount)} left)` : '';
}
function Code({ text, language, wrap }) {
    const { html, isPending, isFailed } = useHighlight(text, language);
    const className = cn('mx-2 mt-2 block min-h-[100px] overflow-x-auto p-2 font-dc-mono text-[14px]/[16px] text-dc-text-code [tab-size:4]', '[&::-webkit-scrollbar]:size-1 [&::-webkit-scrollbar-track]:mx-[0.5em] [&::-webkit-scrollbar-thumb]:cursor-move [&::-webkit-scrollbar-thumb]:rounded-[2px] [&::-webkit-scrollbar-thumb]:bg-dc-primary-800/60', wrap && 'wrap-break-word whitespace-pre-wrap');
    return (_jsx("pre", { children: html ? _jsx("code", { className: className, dangerouslySetInnerHTML: { __html: html } }) : _jsx("code", { className: className, "data-discord-pending": isPending || undefined, "data-discord-failed": isFailed || undefined, children: text }) }));
}
function TextControl({ icon, label, menu, side, className, onClick }) {
    const button = (_jsx("button", { type: "button", "aria-label": label, className: cn('dc-focus-ring flex shrink-0 cursor-pointer rounded-[4px]', className), onClick: onClick, children: _jsx(Icon, { name: icon, size: 18 }) }));
    const labelled = _jsx(Tooltip, { label: label, children: button });
    return menu ? _jsx(Popout, { side: side, content: menu, children: labelled }) : labelled;
}
