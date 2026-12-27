'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useSyncExternalStore } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
const subscribeToNothing = () => () => { };
export function EmbedStore({ appName, iconUrl, title, description, children, onAction }) {
    const canCopy = useSyncExternalStore(subscribeToNothing, () => typeof navigator.clipboard?.writeText === 'function', () => false);
    return (_jsxs("div", { className: "@container w-full max-w-[min(601px,100%)] overflow-hidden rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high p-4 text-dc-text", children: [_jsxs("div", { className: "flex items-center justify-between pb-2", children: [_jsxs("span", { className: "flex items-center gap-1 text-[14px]/[18px] font-medium text-dc-text-muted", children: [_jsx(Icon, { name: "shop", size: 12, className: "text-dc-icon" }), appName] }), canCopy && _jsx(Button, { size: "sm", icon: "link", label: "Copy Link", onClick: () => onAction?.('copy-link') })] }), _jsxs("div", { className: "flex flex-wrap gap-4 [@container(max-width:400px)]:flex-col", children: [_jsxs("div", { className: "flex shrink-10 grow-10 basis-[min-content] gap-4", children: [iconUrl && _jsx("button", { type: "button", "aria-label": appName, className: "dc-focus-ring size-11 shrink-0 cursor-pointer rounded-full", onClick: () => onAction?.('open'), children: _jsx("img", { className: "size-11 rounded-full object-cover", src: iconUrl, alt: "" }) }), _jsxs("div", { className: cn('flex min-w-0 flex-col text-[16px]/[20px]', !description && 'justify-evenly'), children: [_jsx("div", { className: "font-semibold", children: title }), description && _jsx("div", { className: "line-clamp-1 font-medium text-dc-text-muted", children: description })] })] }), children && _jsx("div", { className: "flex items-center gap-2 [@container(max-width:400px)]:*:w-full!", children: children })] })] }));
}
