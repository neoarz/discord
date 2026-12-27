'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Children } from 'react';
import { cn } from '../utils.js';
import { AppSelectError } from '../app-select/index.js';
export function ActionRow({ className, children, error, ...props }) {
    if (Children.toArray(children).length === 0)
        return null;
    return (_jsxs("div", { "data-discord-app-controls": true, className: cn('flex max-w-full min-w-0 flex-col', className), ...props, children: [_jsx("div", { className: "flex min-w-0 flex-wrap gap-2", children: children }), error && _jsx(AppSelectError, { children: error })] }));
}
