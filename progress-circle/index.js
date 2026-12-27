'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
/** A ring that fills up. Children are drawn in its middle, and `text-dc-...` colors it. */
export function ProgressCircle({ value, size = 48, strokeWidth = 4, trackColor = 'var(--dc-background-mod-normal)', backgroundColor, label, className, style, children, ...props }) {
    const progress = Math.min(Math.max(value, 0), 100);
    const circle = { cx: 50, cy: 50, r: (100 - strokeWidth) / 2, strokeWidth, fill: 'none', strokeLinecap: 'round', pathLength: 100 };
    return (_jsxs("div", { role: "progressbar", "aria-label": label, "aria-valuenow": Math.round(progress), className: cn('relative shrink-0 text-dc-progressbar-indicator-background', className), style: { width: size, height: size, ...style }, ...props, children: [backgroundColor && _jsx("span", { className: "absolute inset-0 rounded-full backdrop-blur-[2px]", style: { backgroundColor } }), _jsxs("svg", { className: "relative size-full -rotate-90", viewBox: "0 0 100 100", "aria-hidden": true, children: [_jsx("circle", { ...circle, stroke: trackColor }), progress > 0 && _jsx("circle", { ...circle, stroke: "currentColor", strokeDasharray: 100, strokeDashoffset: 100 - progress })] }), children != null && children !== false && _jsx("div", { className: "absolute top-1/2 left-1/2 z-2 flex -translate-1/2 items-center justify-center", children: children })] }));
}
