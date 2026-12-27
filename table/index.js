'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
export function Table({ className, ...props }) {
    return _jsx("table", { className: cn('w-full border-separate border-spacing-0 border-t border-dc-border-subtle px-2 pb-2 text-left font-dc text-[14px]/[18px]', className), ...props });
}
export function TableHeading({ sorted, filterable, filtered, onFilter, className, children, ...props }) {
    const contentClass = cn('flex items-center gap-1 text-[14px]/[18px] font-medium text-dc-text', filtered && 'text-dc-text-strong', sorted && 'text-dc-text-brand');
    return (_jsx("th", { scope: "col", "aria-sort": sorted, className: cn('px-2 pt-2 pb-4 text-left align-middle', className), ...props, children: filterable ? (_jsxs("button", { type: "button", className: cn('dc-focus-ring cursor-pointer rounded-[4px] text-left', contentClass), onClick: onFilter, children: [children, _jsx(Icon, { name: "filters-horizontal", size: 16, className: cn('m-0.5 shrink-0 rotate-90 text-dc-text-muted', filtered && 'text-dc-control-brand-foreground') })] })) : _jsx("span", { className: contentClass, children: children }) }));
}
export function TableHead({ className, children, ...props }) {
    return _jsx("thead", { className: cn('relative', className), ...props, children: _jsx("tr", { className: "relative after:absolute after:inset-x-[-8px] after:bottom-2 after:h-px after:shadow-[0_1px_0_#00000033,0_1.5px_0_#0000000a,0_2px_0_#0000000a] after:content-[''] dc-light:after:shadow-[0_1px_0_#0000001f,0_1.5px_0_#0000000a,0_2px_0_#0000000a]", children: children }) });
}
/** Unlike `dc-hover`, a focused checkbox or button in the row does not count. */
const ROW_HOVER_CLASS = '[&:is(:hover,[data-discord-hovered])>td]:before:opacity-0 [&:is(:hover,[data-discord-hovered])+tr>td]:before:opacity-0';
const ROW_LOADING_CLASS = "relative blur-[3px] duration-64 after:absolute after:inset-0 after:bg-[linear-gradient(-45deg,transparent,#ffffff0d,transparent)] after:content-[''] motion-safe:after:-translate-x-full motion-safe:after:-skew-x-20 motion-safe:after:animate-[dc-table-shimmer_.5s_ease-in-out_infinite]";
export function TableRow({ selected, open, loading, hovered, className, ...props }) {
    const background = open
        ? '*:bg-dc-message-highlight-background'
        : selected
            ? '*:bg-dc-interactive-background-selected'
            : '[&:is(:hover,[data-discord-hovered])>td]:bg-dc-interactive-background-hover';
    return (_jsx("tr", { "aria-selected": selected, "aria-busy": loading, "data-discord-hovered": hovered || undefined, className: cn('group/row transition-[filter] duration-600 ease-in-out *:first:rounded-l-[8px] *:last:rounded-r-[8px]', ROW_HOVER_CLASS, background, props.onClick && 'cursor-pointer', loading && ROW_LOADING_CLASS, className), ...props }));
}
export function TableCell({ compact, className, ...props }) {
    return _jsx("td", { className: cn("relative p-2 align-middle font-medium text-dc-text before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-dc-border-subtle before:content-[''] group-first/row:before:hidden", compact && 'p-1', className), ...props });
}
