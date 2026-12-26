'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
export function Breadcrumbs({ items, selected = items.length - 1, className, ...props }) {
    return (_jsx("nav", { "aria-label": "Breadcrumbs", className: cn('max-w-full min-w-0 overflow-hidden font-dc text-[14px] leading-none font-semibold', className), ...props, children: _jsx("ol", { className: "flex items-center", children: items.map(({ label, onClick }, index) => {
                const isLast = index === items.length - 1;
                const current = index === selected ? 'page' : undefined;
                const colorClass = current && 'text-dc-interactive-text-active';
                return (_jsxs("li", { className: cn('flex items-center text-dc-text-muted', isLast && 'overflow-hidden'), children: [onClick ? (_jsx("button", { type: "button", "aria-current": current, className: cn('cursor-pointer overflow-hidden rounded-[4px] text-left -outline-offset-2 outline-dc-border-focus focus-visible:outline-2', colorClass), onClick: onClick, children: label })) : (_jsx("span", { "aria-current": current, className: colorClass, children: label })), !isLast && _jsx(Icon, { name: "chevron-small-right", size: 18 })] }, label));
            }) }) }));
}
