'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from '../utils.js';
export function AutocompleteMessage({ className, children = 'No options match your search', ...props }) {
    return _jsx("div", { className: cn('flex h-[200px] items-center justify-center text-center text-[14px]/[18px] font-medium whitespace-normal text-dc-primary-400 dc-light:text-[#99aab5]', className), ...props, children: _jsx("p", { children: children }) });
}
