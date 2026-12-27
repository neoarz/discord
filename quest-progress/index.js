'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
/** The green ring around the reward of a quest. A QuestReward goes into it. */
export function QuestProgress({ value, size = 42, strokeWidth = 4, glow, text, className, style, children, ...props }) {
    const radius = (size - strokeWidth) / 2;
    const circle = { cx: size / 2, cy: size / 2, r: radius, strokeWidth, fill: 'none', pathLength: 100 };
    const track = _jsx("circle", { ...circle, className: glow ? 'stroke-[#6c6f7c3d]' : 'stroke-dc-background-mod-strong' });
    return (_jsxs("div", { role: "progressbar", "aria-label": `Quest progress: ${Math.round(value)}%`, "aria-valuenow": Math.round(value), className: cn('relative z-2 flex shrink-0 items-center justify-center', className), style: { width: size, height: size, padding: strokeWidth + 2, ...style }, ...props, children: [_jsx("div", { className: "flex size-full items-center justify-center overflow-hidden rounded-full", children: children }), text && value < 100 && _jsx("span", { className: "absolute flex items-center justify-center rounded-full bg-dc-background-base-lowest/75 font-dc text-[20px]/[24px] font-medium text-dc-text-strong", style: { inset: strokeWidth }, children: text }), _jsxs("svg", { className: "pointer-events-none absolute inset-0 -rotate-90 overflow-visible", viewBox: `0 0 ${size} ${size}`, "aria-hidden": true, children: [!glow && track, track, _jsx("circle", { ...circle, className: cn('stroke-dc-status-positive motion-safe:transition-[stroke-dashoffset] duration-350', glow && 'stroke-[#7bc270] filter-[drop-shadow(0_0_8.3px_#22ff8454)_drop-shadow(0_0_2.7px_#5dffa46b)]'), strokeLinecap: glow ? 'round' : undefined, strokeDasharray: "100 100", strokeDashoffset: 100 - Math.min(Math.max(value, 0), 100) })] })] }));
}
