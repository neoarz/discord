'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
export function InviteBox({ title, strong, className, children }) {
    return (_jsxs("section", { className: cn('w-full max-w-[432px] min-w-40 rounded-[12px] border border-dc-border-subtle bg-dc-background-surface-high p-4 text-dc-text select-none', strong && 'rounded-[8px]', className), children: [title && _jsx("h3", { className: cn('mb-3 truncate text-[14px]/[18px] font-medium text-dc-text-muted', strong && 'text-[16px]/[20px] font-bold text-dc-interactive-text'), children: title }), _jsx("div", { className: "flex flex-wrap items-center gap-4", children: children })] }));
}
export function InviteText({ title, titleClass = 'mb-0.5 font-semibold text-dc-text-strong', children }) {
    return (_jsxs("div", { className: "min-w-px", children: [_jsx("strong", { className: cn('block truncate text-[16px]/[20px]', titleClass), children: title }), _jsx("span", { className: "block text-[14px]/[16px] text-dc-interactive-text", children: children })] }));
}
