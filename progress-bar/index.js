'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
const SIZES = { xs: 'h-0.5 rounded-[2px]', sm: 'h-1 rounded-[3px]', md: 'h-1.5 rounded-[3px]', lg: 'h-2 rounded-[4px]' };
const MOVING_CLASS = 'absolute inset-y-0 bg-dc-progressbar-indicator-background';
export function ProgressBar({ value = 0, indeterminate, size = 'md', color, trackColor, label, className, style, ...props }) {
    const progress = Math.min(Math.max(value, 0), 100);
    const percent = Math.round(progress);
    return (_jsx("div", { role: "progressbar", "aria-label": label, "aria-valuenow": indeterminate ? undefined : percent, "aria-valuetext": indeterminate ? undefined : `${percent} percent complete`, "aria-valuemin": 0, "aria-valuemax": 100, className: cn('relative isolate w-full overflow-hidden bg-dc-progressbar-track-background', SIZES[size], className), style: { background: trackColor, ...style }, ...props, children: indeterminate ? (_jsxs(_Fragment, { children: [_jsx("div", { className: cn(MOVING_CLASS, 'animate-[dc-progress-first_2.1s_cubic-bezier(0.65,0.815,0.735,0.395)_infinite] rounded-[inherit]'), style: { background: color } }), _jsx("div", { className: cn(MOVING_CLASS, 'animate-[dc-progress-second_2.1s_cubic-bezier(0.165,0.84,0.44,1)_1.15s_infinite_backwards] rounded-[inherit]'), style: { background: color } })] })) : (_jsx("div", { className: "size-full rounded-[inherit] bg-dc-progressbar-indicator-background transition-[translate] duration-200 ease-out", style: { background: color, translate: `${progress - 100}%` } })) }));
}
