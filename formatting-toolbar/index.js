'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { EmojiButton } from '../emoji-button/index.js';
import { Icon } from '../icon/index.js';
const STYLES = [
    { name: 'bold', icon: 'bold', label: 'Bold' },
    { name: 'italic', icon: 'italic', label: 'Italic' },
    { name: 'underline', icon: 'underline', label: 'Underline' },
    { name: 'strikethrough', icon: 'strikethrough', label: 'Strikethrough' },
    { name: 'quote', icon: 'quote', label: 'Quote' },
    { name: 'code', icon: 'angle-brackets', label: 'Code' },
    { name: 'spoiler', icon: 'eye', label: 'Spoiler' },
];
export function FormattingToolbar({ selected = [], excluded = [], type = 'floating', className, onSelect, onEmoji }) {
    const isInline = type === 'inline';
    return (_jsxs("div", { role: "toolbar", onMouseDown: isInline ? undefined : (event) => {
            event.preventDefault();
            event.stopPropagation();
        }, "aria-label": "Formatting", className: cn('flex items-center', isInline
            ? '-mb-1 justify-between overflow-hidden rounded-t-[4px] bg-dc-background-mod-normal text-dc-interactive-text dc-light:bg-dc-background-base-lowest'
            : 'relative w-fit rounded-[4px] bg-dc-primary-800 text-dc-primary-300 shadow-[var(--dc-shadow-border),var(--dc-shadow-high)] after:absolute after:top-full after:left-[calc(50%-8px)] after:border-x-8 after:border-t-8 after:border-x-transparent after:border-t-dc-primary-800', className), children: [_jsx("div", { className: cn('flex h-8 overflow-hidden', !isInline && 'rounded-[4px]'), children: STYLES.filter(({ name }) => !excluded.includes(name)).map(({ name, icon, label }) => (_jsxs("span", { className: "flex", children: [_jsx("button", { type: "button", "aria-label": label, "aria-pressed": selected.includes(name), className: cn('dc-focus-ring flex w-8 cursor-pointer items-center justify-center -outline-offset-2 hover:bg-dc-interactive-background-hover aria-pressed:bg-dc-interactive-background-selected', !isInline && 'hover:text-dc-primary-100 aria-pressed:text-white'), onClick: () => onSelect?.(name), children: _jsx(Icon, { name: icon, size: 20 }) }), name === 'strikethrough' && _jsx("span", { className: cn('m-1.5 h-5 w-px', isInline ? 'bg-dc-border-subtle' : 'bg-white/4') })] }, name))) }), isInline && (_jsx(EmojiButton, { className: "mr-2 size-[18px] rounded-none dc-hover:bg-transparent", onClick: onEmoji }))] }));
}
