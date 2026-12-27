'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Fragment } from 'react';
import { cn } from '../utils.js';
const GROUPS = [
    { nameWidth: 96, nameOpacity: 0.14, lineWidths: [260, 180] },
    { nameWidth: 112, nameOpacity: 0.18, lineWidths: [140, 300, 210] },
    { nameWidth: 84, nameOpacity: 0.11, lineWidths: [230] },
    { nameWidth: 104, nameOpacity: 0.16, lineWidths: [310, 160, 270, 130] },
];
export function ChatSkeleton({ groupCount = GROUPS.length, compact, className }) {
    const groups = Array.from({ length: groupCount }, (_, index) => GROUPS[index % GROUPS.length] ?? GROUPS[0]);
    return (_jsx("div", { "aria-hidden": true, className: className, children: groups.map(({ nameWidth, nameOpacity, lineWidths }, index) => (_jsxs("div", { className: cn('relative pr-4', compact ? 'pl-[70px]' : 'mt-4 pl-[72px]'), children: [!compact && _jsx("span", { className: "absolute top-1 left-4 size-10 rounded-full bg-dc-text opacity-8" }), !compact && _jsx(Line, { blobs: [{ width: nameWidth, opacity: nameOpacity }] }), lineWidths.map((width, line) => (_jsxs(Fragment, { children: [compact && line === 0 && _jsx("span", { className: "absolute top-[6.5px] left-4 h-4 rounded-[8px] bg-dc-text", style: { width: 50, opacity: 0.05 } }), _jsx(Line, { compact: compact, blobs: compact ? [{ width: nameWidth, opacity: nameOpacity }, { width, opacity: 0.06 }] : [{ width, opacity: 0.06 }] })] }, width))), index % 2 === 1 && _jsx("div", { className: cn('py-0.5', compact && 'mt-1'), children: _jsx("div", { className: "mt-0.5 h-30 w-60 rounded-[6px] bg-dc-text opacity-3" }) })] }, index))) }));
}
function Line({ blobs, compact }) {
    return (_jsx("div", { className: cn('flex h-5.5 items-center gap-2 overflow-hidden', compact && 'box-content py-0.5'), children: blobs.map((style, index) => _jsx("span", { className: "mt-[3px] h-4 shrink-0 rounded-[8px] bg-dc-text", style: style }, index)) }));
}
