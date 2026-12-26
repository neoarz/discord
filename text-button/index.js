'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { cn, setFocusRing } from '../utils.js';
const VARIANTS = {
    primary: 'text-dc-text-brand',
    secondary: 'text-dc-text-strong',
    danger: 'text-dc-text-feedback-critical',
    'always-white': 'text-white',
};
const SIZES = { xs: 'text-[12px]/[16px]', sm: 'text-[14px]/[18px]', md: 'text-[16px]/[20px]' };
/** A button that is only text. It is underlined under the pointer, and always inside an element with the class `decorate-links`, Discord's setting for that. */
export function TextButton({ variant = 'primary', size = 'md', lines = 1, hovered, className, children, onFocus, ...props }) {
    return (_jsx("button", { type: "button", onFocus: (event) => {
            setFocusRing(event.currentTarget);
            onFocus?.(event);
        }, "data-discord-hovered": hovered || undefined, className: cn('dc-focus-ring inline-flex w-fit max-w-full shrink-0 cursor-pointer rounded-[4px] text-left font-dc font-medium enabled:hover:underline enabled:data-discord-hovered:underline disabled:cursor-not-allowed disabled:opacity-50', VARIANTS[variant], SIZES[size], className), ...props, children: _jsx("span", { className: cn('in-[.decorate-links]:underline', lines > 1 ? 'line-clamp-(--lines)' : 'truncate'), style: lines > 1 ? { '--lines': lines } : undefined, children: children }) }));
}
