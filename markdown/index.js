'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Fragment, useEffect, useState, useSyncExternalStore } from 'react';
import { cn, isImageUrl } from '../utils.js';
import { CodeBlock } from '../code-block/index.js';
import { Emoji } from '../emoji/index.js';
import { EmojiPopout } from '../emoji-popout/index.js';
import { Mention } from '../mention/index.js';
import { Tooltip } from '../tooltip/index.js';
import { formatTimestamp, relative, tickInterval } from './markdown-timestamp.js';
import { parseMarkdown, toPlainText } from './markdown-parser.js';
const LINK_CLASS = 'dc-focus-ring rounded-[4px] text-dc-text-link hover:underline';
const SPOILER_BLOCKS = cn('[&_:is(h1,h2,h3,li,small)>span]:rounded-[4px] [&_:is(h1,h2,h3,li,small)>span]:box-decoration-clone [&_:is(h1,h2,h3,li,small)>span]:bg-(--cover)', '[&_blockquote]:relative [&_:is(blockquote,pre>div)]:before:absolute [&_:is(blockquote,pre>div)]:before:inset-0 [&_:is(blockquote,pre>div)]:before:rounded-[4px] [&_:is(blockquote,pre>div)]:before:bg-(--cover) [&_:is(blockquote,pre>div)]:before:pointer-events-none');
function Spoiler({ children }) {
    const [isRevealed, setIsRevealed] = useState(false);
    if (isRevealed)
        return _jsx("span", { className: cn('rounded-[4px] box-decoration-clone [--cover:var(--dc-background-mod-subtle)] bg-(--cover)', SPOILER_BLOCKS), children: children });
    return (_jsx("span", { role: "button", tabIndex: 0, "aria-label": "Spoiler", className: "dc-focus-ring cursor-pointer rounded-[4px] box-decoration-clone [--cover:var(--dc-spoiler-hidden-background)] bg-(--cover) transition-colors duration-200 hover:[--cover:var(--dc-spoiler-hidden-background-hover)]", "aria-expanded": false, onClick: (event) => {
            event.preventDefault();
            event.stopPropagation();
            setIsRevealed(true);
        }, onKeyDown: (event) => {
            if (event.key !== 'Enter' && event.key !== ' ')
                return;
            event.preventDefault();
            event.stopPropagation();
            setIsRevealed(true);
        }, children: _jsx("span", { inert: true, className: cn('pointer-events-none text-transparent [&_span]:opacity-0 [&_code]:opacity-0 [&_a]:opacity-0 [&_li]:marker:text-dc-text', SPOILER_BLOCKS, '[&_:is(h1,h2,h3,li,small)>span]:text-transparent! [&_:is(h1,h2,h3,li,small)>span]:opacity-100!'), children: children }) }));
}
const HEADINGS = [
    { Tag: 'h1', className: 'text-[24px]/[1.375em]' },
    { Tag: 'h2', className: 'text-[20px]/[1.375em]' },
    { Tag: 'h3', className: 'text-[16px]/[1.375em] first:mt-(--dc-first-heading,4px)' },
];
function Heading({ level, content }) {
    const { Tag, className } = HEADINGS[level - 1] ?? HEADINGS[2];
    return _jsx(Tag, { className: cn('mt-4 mb-2 font-semibold text-dc-text-strong first:mt-(--dc-first-heading,8px) last:mb-(--dc-first-heading,8px)', className), children: _jsx("span", { children: renderNodes(content) }) });
}
function List({ start, items }) {
    const content = items.map((item, index) => _jsx("li", { className: "mb-1 whitespace-break-spaces", children: _jsx("span", { children: renderNodes(item) }) }, index));
    if (start === undefined)
        return _jsx("ul", { className: "mt-1 ml-4 list-disc [ol_&]:list-[circle] [ul_&]:list-[circle]", children: content });
    const digits = String(start + items.length - 1).length;
    const style = { '--dc-digits': digits, '--dc-before-first': start - 1 };
    return _jsx("ol", { start: start, className: "mt-1 ml-[calc(0.4em+var(--dc-digits)*0.6em)] list-decimal", style: style, children: content });
}
function Quote({ content }) {
    return (_jsxs("div", { className: "my-1 flex", children: [_jsx("div", { className: "w-1 shrink-0 rounded-[4px] bg-dc-spine" }), _jsx("blockquote", { className: "max-w-[90%] text-dc-text-subtle min-w-0 pr-2 pl-3 [&_pre]:max-w-full", children: renderNodes(content) })] }));
}
function Link({ url, title, content }) {
    const words = toPlainText(content);
    const isMasked = title !== undefined || words !== url;
    return _jsx("a", { className: LINK_CLASS, href: url, title: isMasked ? `${title ?? words}\n\n(${url})` : url, children: renderNodes(content) });
}
function RelativeTime({ target }) {
    const [, update] = useState(0);
    useEffect(() => {
        const timer = setInterval(() => update((tick) => tick + 1), tickInterval(target));
        return () => clearInterval(timer);
    }, [target]);
    return relative(target);
}
const subscribeToNothing = () => () => { };
/** A server knows neither the time zone nor the time of the reader, so it writes the full date in UTC. */
function UnixTime({ seconds, format }) {
    const isInBrowser = useSyncExternalStore(subscribeToNothing, () => true, () => false);
    const words = isInBrowser ? formatTimestamp(seconds, format) : formatTimestamp(seconds, 'f', 'UTC');
    return words && _jsx(Timestamp, { ...words });
}
function Timestamp({ time, date, relativeTo }) {
    const text = _jsx("span", { className: "rounded-[3px] bg-dc-background-mod-normal px-0.5", children: relativeTo === undefined ? time : _jsx(RelativeTime, { target: relativeTo }) });
    return date ? _jsx(Tooltip, { label: date, className: "max-w-none", children: text }) : text;
}
function renderNode(node, type) {
    switch (node.type) {
        case 'text': return _jsx("span", { children: node.content });
        case 'strong': return _jsx("strong", { className: "font-bold", children: renderNodes(node.content, type) });
        case 'em': return _jsx("em", { children: renderNodes(node.content, type) });
        case 'u': return _jsx("u", { children: renderNodes(node.content, type) });
        case 's': return _jsx("s", { children: renderNodes(node.content, type) });
        case 'spoiler': return _jsx(Spoiler, { children: renderNodes(node.content, type) });
        case 'inline-code': return _jsx("code", { className: "my-[-0.2em] rounded-[4px] border border-dc-border-normal bg-dc-background-code px-[0.2em] font-dc-mono text-[85%]/[18px] whitespace-pre-wrap", children: node.content });
        case 'code-block': return _jsx(CodeBlock, { language: node.language || undefined, children: node.content });
        case 'subtext': return _jsx("small", { className: "block text-[length:var(--dc-small,14px)] leading-[1.375em] text-dc-text-subtle", children: _jsx("span", { children: renderNodes(node.content, type) }) });
        case 'heading': return _jsx(Heading, { ...node });
        case 'list': return _jsx(List, { ...node });
        case 'quote': return _jsx(Quote, { content: node.content });
        case 'link': return _jsx(Link, { ...node });
        case 'attachment': return type === 'preview'
            ? _jsx(Mention, { preview: true, type: "attachment", name: node.name })
            : _jsx("a", { href: node.url, className: "dc-focus-ring cursor-pointer", children: _jsx(Mention, { type: "attachment", name: node.name, tabIndex: undefined }) });
        case 'mention': return _jsx(Mention, { preview: type === 'preview', unresolved: node.unresolved, type: node.mention, name: node.name, color: node.color, channelType: node.channelType });
        case 'timestamp': return _jsx(Timestamp, { ...node });
        case 'unix-time': return _jsx(UnixTime, { ...node });
        case 'emoji': return _jsx(Emoji, { value: node.value, name: node.name, popout: type !== 'voice-status' && node.name && _jsx(EmojiPopout, { name: node.name, value: node.value, description: emojiDescription(node.value) }) });
        case 'paragraph': return _jsx("p", { children: renderNodes(node.content, type) });
        case 'newline': return '\n';
        case 'break': return _jsx("br", {});
    }
}
function renderNodes(nodes, type) {
    return nodes.map((node, index) => _jsx(Fragment, { children: renderNode(node, type) }, index));
}
/** In a reply line, headings and lists stand between the words. */
const SINGLE_LINE_CLASS = cn('[&_small]:inline [&_small]:text-[length:inherit] [&_small]:leading-[inherit] [&_small]:text-inherit [&_small]:after:content-["_"]', '[&_:is(h1,h2,h3)]:m-0! [&_:is(h1,h2,h3)]:inline [&_:is(h1,h2,h3)]:pr-4 [&_:is(h1,h2,h3)]:text-[length:inherit] [&_:is(h1,h2,h3)]:leading-[1.25em] [&_:is(h1,h2,h3)]:whitespace-normal [&_:is(h1,h2,h3)]:text-inherit', '[&_:is(ol,ul)]:m-0 [&_:is(ol,ul)]:inline [&_:is(ol,ul)]:pr-2 [&_li]:inline [&_li]:pr-2 [&_li]:before:pr-1 [&_ul>li]:before:content-["•"] [&_li_ul>li]:before:px-1 [&_li_ul>li]:before:text-[10px] [&_li_ul>li]:before:content-["○"]', '[&_ol]:[counter-reset:dc-item_var(--dc-before-first)] [&_ol>li]:[counter-increment:dc-item] [&_ol>li]:before:content-[counter(dc-item)"."]');
const MAX_JUMBO_EMOJI = 30;
function hasOnlyEmoji(nodes) {
    const emojiCount = nodes.filter(({ type }) => type === 'emoji').length;
    return emojiCount > 0 && emojiCount <= MAX_JUMBO_EMOJI && nodes.every((node) => node.type === 'emoji' || (node.type === 'text' && node.content.trim() === ''));
}
export function Markdown({ children, type = 'message', className, jumboEmoji, prefix, suffix }) {
    const nodes = parseMarkdown(children, type);
    const isJumbo = jumboEmoji && hasOnlyEmoji(nodes);
    const isSingleLine = type === 'reply' || type === 'thread-preview' || type === 'preview';
    return (_jsxs("div", { className: cn('min-w-0 whitespace-break-spaces wrap-break-word', isSingleLine && SINGLE_LINE_CLASS, isJumbo && '[&_.dc-emoji]:size-12 [&_.dc-emoji]:align-middle', className), children: [prefix, renderNodes(nodes, type), suffix] }));
}
/** The same formatting without an element around it, for text inside a line. */
export function MarkdownInline({ children, type = 'reply' }) {
    return _jsx(_Fragment, { children: renderNodes(parseMarkdown(children, type), type) });
}
function emojiDescription(value) {
    return isImageUrl(value) ? 'This emoji is from this server. You can use it everywhere.' : 'A default emoji. You can use this emoji everywhere on Discord.';
}
