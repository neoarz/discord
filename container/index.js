'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Children } from 'react';
import { cn } from '../utils.js';
import { Spoiler } from '../spoiler/index.js';
export function Container({ accentColor, spoiler, className, children, ...props }) {
    if (Children.toArray(children).length === 0)
        return null;
    const container = (_jsxs("div", { "data-discord-container": true, className: cn('dc-app-component relative flex max-w-[min(600px,100%)] flex-col gap-2 overflow-hidden rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high p-4', className), ...props, children: [accentColor && _jsx("span", { className: "absolute inset-y-0 left-0 w-1", style: { backgroundColor: accentColor } }), children] }));
    return spoiler ? _jsx(Spoiler, { className: "dc-app-component w-auto", children: container }) : container;
}
