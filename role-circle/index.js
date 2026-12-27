'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from 'react';
import { cn } from '../utils.js';
export function RoleCircle({ color, className, style, ...props }) {
    const [first, ...others] = [color ?? []].flat();
    if (!first)
        return null;
    const background = others.length > 0 ? `linear-gradient(to right, ${[first, ...others, first].join(', ')})` : first;
    return _jsx("span", { className: cn('mx-1 block size-3 shrink-0 rounded-full', className), style: { background, ...style }, ...props });
}
export function RoleCircleOutlined({ color, showBackground = true, className, ...props }) {
    const id = useId();
    const colors = [color ?? []].flat();
    if (colors.length === 0)
        return null;
    const fill = colors.length > 1 ? `url(#${id})` : colors[0];
    return (_jsxs("svg", { className: cn('inline-block size-[1.25em] shrink-0 align-text-bottom', className), viewBox: "0 0 20 20", fill: "none", "aria-hidden": true, ...props, children: [_jsx("linearGradient", { id: id, children: colors.map((stop, index) => _jsx("stop", { offset: index / Math.max(colors.length - 1, 1), stopColor: stop }, index)) }), showBackground && _jsx("rect", { width: "20", height: "20", rx: "4", className: "fill-dc-background-mod-normal" }), _jsx("circle", { cx: "10", cy: "10", r: "6", className: "fill-dc-text-strong" }), _jsx("circle", { cx: "10", cy: "10", r: "6", fill: fill, opacity: "0.4" }), _jsx("circle", { cx: "10", cy: "10", r: "5", fill: fill })] }));
}
