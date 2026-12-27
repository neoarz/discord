'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Children, useId, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
/** Put a CollapsibleItem in it for each part. It has its own box outside a Container. */
export function Collapsible({ className, ...props }) {
    if (Children.toArray(props.children).length === 0)
        return null;
    return (_jsx("div", { className: cn('dc-app-component flex max-w-[600px] flex-col rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high p-4 font-dc in-data-discord-container:rounded-none in-data-discord-container:border-0 in-data-discord-container:bg-transparent in-data-discord-container:p-0 in-data-discord-container:not-last:border-b in-data-discord-container:not-last:pb-2', className), ...props }));
}
export function CollapsibleItem({ label, description, defaultOpen = false, onOpenChange, children }) {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    function toggle() {
        setIsOpen(!isOpen);
        onOpenChange?.(!isOpen);
    }
    const id = useId();
    return (_jsxs("div", { className: "border-b border-dc-border-subtle py-2 first:pt-0 last:border-b-0 last:pb-0", children: [_jsxs("button", { type: "button", id: `${id}-trigger`, "aria-expanded": isOpen, "aria-controls": id, className: "dc-focus-ring flex w-full cursor-pointer items-center justify-between gap-2 rounded-[4px] text-left", onClick: toggle, children: [_jsxs("span", { className: "min-w-0 wrap-anywhere", children: [_jsx("span", { className: "block truncate text-[14px]/[18px] font-medium text-dc-text", children: label }), description && _jsx("span", { className: "line-clamp-2 text-[12px]/[16px] text-dc-text-muted", children: description })] }), _jsx(Icon, { name: "chevron-large-down", size: 18, className: cn('shrink-0 text-dc-icon-strong motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out', !isOpen && '-rotate-90') })] }), _jsx("div", { id: id, role: "group", "aria-labelledby": `${id}-trigger`, inert: !isOpen, className: cn('grid motion-safe:transition-[grid-template-rows] motion-safe:duration-200 motion-safe:ease-in-out', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'), children: _jsx("div", { className: "min-h-0 overflow-hidden", children: _jsx("div", { className: "flex flex-col gap-2 pt-2", children: children }) }) })] }));
}
