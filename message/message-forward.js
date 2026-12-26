'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { Markdown } from '../markdown/index.js';
import { messageDirection } from './message-context.js';
/** A forwarded message. It is the content of a Message. */
export function MessageForward({ content, source, onSourceClick, children }) {
    return (_jsxs("div", { className: "flex w-full", children: [_jsx("div", { className: "mr-3 w-1 shrink-0 rounded-[2px] bg-dc-border-subtle" }), _jsxs("div", { className: "flex min-w-0 grow flex-col", children: [_jsxs("div", { className: "mt-0.5 mb-1 flex items-center gap-1 self-start text-[14px]/[18px] font-semibold text-dc-text-muted italic", children: [_jsx(Icon, { name: "arrow-angle-right-up", size: 16, className: "shrink-0" }), "Forwarded"] }), content !== undefined && _jsx(Markdown, { className: cn('font-(--dc-weight-body)', messageDirection(content)), jumboEmoji: true, children: content }), children && _jsx("div", { className: "grid grid-cols-[minmax(0,1fr)] justify-items-start gap-1 py-0.5", children: children }), source && (_jsxs("button", { type: "button", className: "dc-focus-ring group/source mt-1 flex max-w-full cursor-pointer items-center gap-1 self-start rounded-[4px] py-px text-[14px]/[18px] font-medium text-dc-text-muted hover:bg-dc-interactive-background-hover", onClick: onSourceClick, children: [source.iconUrl && _jsx("img", { className: "size-4 shrink-0 rounded-[4px] object-cover", src: source.iconUrl, alt: "" }), _jsx("span", { className: "overflow-hidden text-ellipsis whitespace-pre group-hover/source:text-dc-interactive-text-hover", children: `${source.name}  •  ${source.time}` }), _jsx(Icon, { name: "chevron-small-right", size: 12, className: "shrink-0" })] }))] })] }));
}
