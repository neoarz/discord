'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { Emoji } from '../emoji/index.js';
import { EMOJI_PICKER_SECTIONS } from '../emoji-picker/index.js';
import { Icon } from '../icon/index.js';
/** Shows the chosen emoji. Open the emoji picker yourself in `onClick`. */
export function EmojiSelect({ emoji, name, variant = 'button', label = variant === 'field' ? 'Click to select' : 'Add Emoji', hovered, disabled, onRemove, className, ...props }) {
    const [face, setFace] = useState(SMILE);
    const pickFace = () => setFace(Math.floor(FACE_COUNT * Math.random()));
    const button = 'cursor-pointer outline-none focus-visible:outline-4 focus-visible:outline-dc-focus-ring disabled:cursor-not-allowed';
    if (variant === 'button') {
        return (_jsx("button", { type: "button", "aria-label": label, "data-discord-hovered": hovered || undefined, disabled: disabled, className: cn(button, 'group/emoji flex size-10 shrink-0 items-center justify-center rounded-[8px] enabled:dc-hover:bg-dc-interactive-background-hover disabled:opacity-50', className), ...props, onMouseEnter: (event) => {
                pickFace();
                props.onMouseEnter?.(event);
            }, children: emoji ? _jsx(Emoji, { value: emoji, className: "size-6" }) : _jsx(EmptyFace, { face: face }) }));
    }
    return (_jsxs("div", { "data-discord-hovered": hovered || undefined, className: cn('group/field relative flex h-10 min-w-[16ch] items-center gap-2 rounded-[8px] border border-dc-input-border bg-dc-input-background px-3 font-dc text-[16px]/[20px]', disabled && 'opacity-50', className), children: [_jsx("button", { type: "button", "aria-label": label, disabled: disabled, className: cn(button, 'absolute -inset-px rounded-[8px]'), ...props, children: !emoji && _jsx("span", { "data-discord-hovered": hovered || undefined, onMouseEnter: pickFace, className: "group/emoji absolute top-1/2 left-[13px] -translate-y-1/2", children: _jsx(EmptyFace, { face: face }) }) }), emoji && _jsx(Emoji, { value: emoji, className: "pointer-events-none size-[19.25px] shrink-0" }), _jsx("span", { className: cn('pointer-events-none min-w-0 flex-1 truncate', emoji ? 'text-dc-text' : 'pl-[26px] text-dc-text-muted'), children: emoji ? `:${name ?? findName(emoji) ?? 'emoji'}:` : label }), emoji && onRemove && (_jsx("button", { type: "button", "aria-label": "Remove", disabled: disabled, className: cn(button, 'relative rounded-[4px] text-dc-icon-subtle opacity-0 group-dc-hover/field:opacity-100 enabled:hover:text-dc-icon-strong focus-visible:opacity-100'), onClick: (event) => { event.stopPropagation(); onRemove(); }, children: _jsx(Icon, { name: "circle-x", size: 16 }) }))] }));
}
function findName(emoji) {
    return EMOJI_PICKER_SECTIONS.flatMap((section) => section.emoji).find(({ value }) => value === emoji)?.name;
}
const FACE = 'absolute inset-0 bg-size-[360px_72px] mask-size-[360px_72px]';
const FACE_COUNT = 77;
const SMILE = 50;
function EmptyFace({ face }) {
    const position = `${-(face % 20) * 18}px ${-Math.floor(face / 20) * 18}px`;
    return (_jsxs("span", { className: "relative block size-[18px] shrink-0 transition-[scale] duration-150 group-dc-hover/emoji:scale-[1.14]", children: [_jsx("span", { className: cn(FACE, "bg-(image:--dc-image-emoji-button) opacity-0 group-dc-hover/emoji:opacity-100"), style: { backgroundPosition: position } }), _jsx("span", { className: cn(FACE, "bg-dc-interactive-text mask-(image:--dc-image-emoji-button-mask) group-dc-hover/emoji:opacity-0"), style: { maskPosition: position } })] }));
}
