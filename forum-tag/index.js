'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { Emoji } from '../emoji/index.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
const SIZES = {
    sm: { pill: 'h-6 px-2 text-[12px]/[16px]', emoji: 'size-3' },
    md: { pill: 'h-8 px-3 text-[14px]/[18px]', emoji: 'size-3.5' },
};
const VARIANTS = {
    danger: 'border-dc-border-feedback-critical bg-dc-background-feedback-mod-critical text-dc-text-feedback-critical',
    success: 'bg-dc-background-feedback-mod-positive text-dc-text-feedback-positive',
    warning: 'bg-dc-background-feedback-mod-warning text-dc-text-feedback-warning',
};
const PILL_CLASS = 'inline-flex max-w-full items-center overflow-hidden rounded-[20px] border border-dc-border-subtle bg-dc-control-secondary-background font-dc font-semibold text-dc-control-secondary-text motion-safe:transition-[background-color] motion-safe:duration-200 motion-safe:ease-[ease]';
/** A tag of a forum. With `onClick` or `removable` it is a button. */
export function ForumTag({ name, emoji, size = 'md', variant, selected, disabled, removable, className, onClick, ...props }) {
    const [isHovered, setIsHovered] = useState(false);
    const { pill, emoji: emojiClass } = SIZES[size];
    const isClickable = removable || onClick !== undefined;
    const isRemoving = removable && isHovered;
    const look = cn(PILL_CLASS, pill, selected && 'border-dc-brand-500 bg-dc-brand-500/15 text-dc-reaction-text-reacted dc-light:bg-dc-brand-160 dc-light:text-[#263378]', selected && !isClickable && !disabled && 'hover:bg-dc-opacity-blurple-32', variant && !isClickable && VARIANTS[variant], disabled && 'cursor-not-allowed opacity-50', className);
    const content = (_jsxs(_Fragment, { children: [emoji && !isRemoving && _jsx(Emoji, { value: emoji, className: cn('mr-1.5 shrink-0', emojiClass) }), isRemoving && (_jsx("span", { className: "mr-1.5 flex size-3.5 shrink-0 items-center justify-center rounded-full bg-dc-background-surface-high", children: _jsx(Icon, { name: "x-small", size: 12, className: "text-dc-text-strong" }) })), _jsx("span", { className: "truncate", children: name })] }));
    if (!isClickable)
        return _jsx("span", { className: look, ...props, children: content });
    return (_jsx("button", { type: "button", "aria-label": `Filter by tag, ${name}`, "aria-pressed": selected, disabled: disabled, className: cn(look, 'dc-focus-ring enabled:cursor-pointer', selected
            ? 'enabled:hover:bg-dc-opacity-blurple-32 enabled:active:bg-dc-opacity-blurple-12'
            : 'enabled:hover:bg-dc-control-secondary-background-hover enabled:active:bg-dc-control-secondary-background-active'), onClick: onClick, ...props, onPointerEnter: (event) => {
            setIsHovered(true);
            props.onPointerEnter?.(event);
        }, onPointerLeave: (event) => {
            setIsHovered(false);
            props.onPointerLeave?.(event);
        }, children: content }));
}
export function ForumTagOverflow({ tags, size = 'sm', className }) {
    return (_jsx(Tooltip, { rich: true, label: _jsx("span", { className: "flex flex-wrap", children: tags.map((tag) => _jsx(ForumTag, { ...tag, size: "sm", className: "mx-0.5 my-1" }, tag.name)) }), children: _jsxs("span", { className: cn(PILL_CLASS, SIZES[size].pill, 'text-dc-text', className), children: ["+", tags.length] }) }));
}
