'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from '../utils.js';
export function ActionRow({ className, ...props }) {
    return _jsx("div", { "data-discord-app-controls": true, className: cn('flex flex-wrap gap-2', className), ...props });
}
