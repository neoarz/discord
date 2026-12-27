'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from '../utils.js';
export function Separator({ spacing = 'sm', divider = true, className }) {
    return _jsx("hr", { className: cn('dc-app-component w-full border-0', divider && 'border-b border-dc-background-mod-strong', spacing === 'lg' && 'my-2', className) });
}
