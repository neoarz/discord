'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { cva } from 'class-variance-authority';
import { cn, setFocusRing } from '../utils.js';
import { Emoji } from '../emoji/index.js';
import { Icon } from '../icon/index.js';
import { Spinner } from '../spinner/index.js';
import { Tooltip } from '../tooltip/index.js';
export const buttonVariants = cva('relative inline-flex max-w-full shrink-0 cursor-pointer items-center justify-center rounded-[8px] border dc-focus-ring font-dc font-medium transition-colors duration-50 ease-in select-none hover:duration-150 hover:ease-out disabled:pointer-events-none disabled:opacity-50', {
    variants: {
        variant: {
            primary: 'border-dc-control-primary-border bg-dc-control-primary-background text-dc-control-primary-text enabled:hover:bg-dc-control-primary-background-hover enabled:active:bg-dc-control-primary-background-active',
            secondary: 'border-dc-control-secondary-border bg-dc-control-secondary-background text-dc-control-secondary-text enabled:hover:bg-dc-control-secondary-background-hover enabled:active:bg-dc-control-secondary-background-active',
            success: 'border-dc-control-connected-border bg-dc-control-connected-background text-dc-control-connected-text enabled:hover:bg-dc-control-connected-background-hover enabled:active:bg-dc-control-connected-background-active',
            danger: 'border-dc-control-critical-primary-border bg-dc-control-critical-primary-background text-dc-control-critical-primary-text enabled:hover:bg-dc-control-critical-primary-background-hover enabled:active:bg-dc-control-critical-primary-background-active',
            'danger-secondary': 'border-dc-control-critical-secondary-border bg-dc-control-critical-secondary-background text-dc-control-critical-secondary-text enabled:hover:bg-dc-control-critical-secondary-background-hover enabled:active:bg-dc-control-critical-secondary-background-active',
            'overlay-primary': 'border-dc-control-overlay-primary-border bg-dc-control-overlay-primary-background text-dc-control-overlay-primary-text enabled:hover:bg-dc-control-overlay-primary-background-hover enabled:active:bg-dc-control-overlay-primary-background-active',
            'overlay-secondary': 'border-dc-control-overlay-secondary-border bg-dc-control-overlay-secondary-background text-dc-control-overlay-secondary-text enabled:hover:bg-dc-control-overlay-secondary-background-hover enabled:active:bg-dc-control-overlay-secondary-background-active',
            expressive: [
                'isolate border-transparent text-dc-control-expressive-text',
                'after:absolute after:-inset-px after:-z-1 after:rounded-[8px] after:bg-dc-control-expressive-background after:transition-[background-color,inset] after:duration-150 after:ease-[ease] enabled:hover:after:bg-dc-control-expressive-background-hover enabled:active:after:inset-0 enabled:active:after:bg-dc-control-expressive-background-active',
                'enabled:before:absolute enabled:before:-inset-[9px] enabled:before:-z-2 enabled:before:rounded-[8px] enabled:before:bg-linear-to-r enabled:before:from-dc-premium-perk-blue enabled:before:via-dc-premium-perk-purple enabled:before:to-dc-premium-perk-pink enabled:before:blur-[10px] motion-reduce:enabled:before:blur-[7px]',
            ],
            'color-mix': [
                'border-0 text-dc-icon-strong enabled:hover:text-dc-control-icon-only-icon-hover',
                'before:absolute before:inset-0 before:rounded-[8px] before:border before:border-transparent before:mix-blend-plus-lighter before:transition-colors before:duration-50 before:ease-in enabled:hover:before:border-dc-border-subtle enabled:hover:before:bg-dc-control-icon-only-background-hover enabled:hover:before:duration-150 enabled:hover:before:ease-out enabled:active:before:bg-dc-control-icon-only-background-active dc-light:before:mix-blend-difference',
            ],
            link: 'border-dc-control-secondary-border bg-dc-control-secondary-background text-dc-control-secondary-text enabled:hover:bg-dc-control-secondary-background-hover enabled:active:bg-dc-control-secondary-background-active',
        },
        size: {
            xs: 'h-6 min-w-15 rounded-[4px] px-[7px] text-[12px]/[16px]',
            sm: 'h-8 min-w-15 px-[11px] text-[14px]/[18px]',
            md: 'h-10 min-w-25 px-[15px] text-[16px]/[20px]',
        },
    },
    compoundVariants: [
        { variant: 'color-mix', size: 'xs', class: 'h-[22px]' },
        { variant: 'color-mix', size: 'sm', class: 'h-[30px]' },
        { variant: 'color-mix', size: 'md', class: 'h-[38px]' },
    ],
    defaultVariants: { variant: 'primary', size: 'md' },
});
const ICON_ONLY = {
    shape: { xs: 'w-6', sm: 'w-8', md: 'w-10' },
    look: 'border-transparent bg-transparent text-dc-control-icon-only-icon enabled:hover:border-dc-control-icon-only-border-hover enabled:hover:bg-dc-control-icon-only-background-hover enabled:hover:text-dc-control-icon-only-icon-hover enabled:active:bg-dc-control-icon-only-background-active',
};
const ICON_SIZES = { xs: 12, sm: 16, md: 20 };
/** Discord's button keeps its height when it shares the room of a column. */
const FULL_WIDTH = { xs: 'max-h-6 min-h-6', sm: 'max-h-8 min-h-8', md: 'max-h-10 min-h-10' };
const MIX_FULL_WIDTH = { xs: 'max-h-[22px] min-h-[22px]', sm: 'max-h-[30px] min-h-[30px]', md: 'max-h-[38px] min-h-[38px]' };
const SPINNER_SCALES = { xs: 'scale-75', sm: 'scale-75', md: 'scale-90' };
function preventClick(event) {
    event.preventDefault();
}
function ButtonSpinner({ loading, size }) {
    const [visible, setVisible] = useState(loading);
    if (loading && !visible)
        setVisible(true);
    useEffect(() => {
        if (loading || !visible)
            return;
        const timer = setTimeout(() => setVisible(false), 500);
        return () => clearTimeout(timer);
    }, [loading, visible]);
    if (!visible && !loading)
        return null;
    return (_jsx(Spinner, { type: "pulsing-ellipsis", "aria-hidden": !loading, className: cn('absolute inset-0 text-current motion-reduce:[--travel:0%] in-data-discord-app-controls:hidden', loading ? 'animate-[dc-button-in_.2s_ease_forwards]' : 'animate-[dc-button-out_.2s_ease_forwards]', SPINNER_SCALES[size]) }));
}
const DOT_DELAYS = ['-1.2s', '-1.05s', '-0.9s'];
export function ButtonAppDots() {
    return (_jsx("span", { role: "img", "aria-label": "Loading", className: "flex shrink-0 gap-[1.75px] text-dc-text", children: DOT_DELAYS.map((animationDelay) => _jsx("span", { className: "size-[7px] animate-dc-typing rounded-full bg-current", style: { animationDelay } }, animationDelay)) }));
}
export function Button({ variant, size = 'md', emoji, icon, iconPosition = 'start', label, loading, fullWidth, rounded, className, children, onFocus, ...props }) {
    // An empty text and a zero are still a text, as in Discord.
    const hasText = children != null && typeof children !== 'boolean';
    const isIconOnly = Boolean(icon) && !hasText;
    const iconElement = icon && _jsx(Icon, { name: icon, size: ICON_SIZES[size], className: "shrink-0" });
    const blocked = props.disabled || loading;
    const button = (_jsx("button", { type: "button", onFocus: (event) => {
            setFocusRing(event.currentTarget);
            onFocus?.(event);
        }, "aria-label": label, "aria-busy": loading, "data-discord-text-button": hasText || undefined, className: cn(buttonVariants({ variant, size }), isIconOnly && ['min-w-0 px-0', variant === 'color-mix' ? 'aspect-square' : ICON_ONLY.shape[size], !variant && ICON_ONLY.look], fullWidth && hasText && ['w-full flex-1', variant === 'color-mix' ? MIX_FULL_WIDTH[size] : FULL_WIDTH[size]], 'in-data-discord-app-controls:shrink in-data-discord-app-controls:duration-200 in-data-discord-app-controls:ease-[ease] in-data-discord-app-controls:disabled:pointer-events-auto in-data-discord-app-controls:disabled:cursor-not-allowed', rounded && 'rounded-full after:rounded-full before:rounded-full', className), ...props, onClick: blocked ? preventClick : props.onClick, onDoubleClick: blocked ? preventClick : props.onDoubleClick, onMouseDown: blocked ? undefined : props.onMouseDown, onMouseUp: blocked ? undefined : props.onMouseUp, onMouseEnter: blocked ? undefined : props.onMouseEnter, onMouseLeave: blocked ? undefined : props.onMouseLeave, onKeyDown: blocked ? undefined : props.onKeyDown, children: _jsxs("span", { className: "relative flex h-full w-full min-w-0 items-center justify-center overflow-hidden rounded-[8px] in-data-discord-app-controls:rounded-none", children: [_jsxs("span", { className: cn('flex min-w-0 items-center justify-center gap-1 transition-[opacity,translate] duration-200 ease-out in-data-discord-app-controls:transition-none', loading && 'opacity-0 motion-safe:not-in-data-discord-app-controls:-translate-y-full'), children: [emoji && _jsx(Emoji, { value: emoji, className: "shrink-0" }), iconPosition === 'start' && iconElement, hasText && _jsx("span", { className: "truncate", children: children }), iconPosition === 'end' && iconElement, variant === 'link' && _jsx(Icon, { name: "window-launch", size: 16, className: "ml-1 shrink-0" })] }), loading != null && _jsx(ButtonSpinner, { loading: loading, size: size }), loading && _jsx("span", { className: "absolute inset-0 hidden translate-y-[1.5px] items-center justify-center in-data-discord-app-controls:flex", children: _jsx(ButtonAppDots, {}) })] }) }));
    return isIconOnly && label ? _jsx(Tooltip, { label: label, children: button }) : button;
}
