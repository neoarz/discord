'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { cn } from '../utils.js';
import { Emoji } from '../emoji/index.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
/** The bar over the top right corner of a message. Pass it to `actions` of a Message. */
export function MessageActions({ shiftActions, className, children, onClick, onContextMenu, ...props }) {
    const isExpanded = useShiftKey(shiftActions !== undefined);
    return (_jsx("div", { role: "group", "aria-label": "Message Actions", onClick: (event) => {
            event.stopPropagation();
            onClick?.(event);
        }, onContextMenu: (event) => {
            event.stopPropagation();
            onContextMenu?.(event);
        }, className: cn('flex w-max items-center rounded-[8px] border border-dc-border-muted bg-dc-background-surface-high p-0.5 shadow-dc-low transition-shadow duration-100 ease-out select-none hover:border-dc-border-subtle hover:shadow-dc-medium has-data-discord-hovered:border-dc-border-subtle has-data-discord-hovered:shadow-dc-medium', className), ...props, children: isExpanded ? shiftActions : children }));
}
function useShiftKey(isEnabled) {
    const [isHeld, setIsHeld] = useState(false);
    useEffect(() => {
        if (!isEnabled)
            return;
        const controller = new AbortController();
        const { signal } = controller;
        const update = (event) => setIsHeld(event.shiftKey);
        window.addEventListener('keydown', update, { signal });
        window.addEventListener('keyup', update, { signal });
        window.addEventListener('mousemove', update, { signal });
        window.addEventListener('blur', () => setIsHeld(false), { signal });
        return () => controller.abort();
    }, [isEnabled]);
    return isEnabled && isHeld;
}
export function MessageAction({ label, icon, emoji, hint, variant, selected, hovered, disabled, className, ...props }) {
    const isDrawnHovered = hovered && !disabled;
    const graphicClass = cn('block size-5 motion-safe:transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-enabled/action:group-hover/action:scale-110 group-enabled/action:group-active/action:scale-100', isDrawnHovered && 'scale-110');
    return (_jsx(Tooltip, { label: hint ? _jsx(TwoLines, { title: label, hint: hint }) : label, open: hovered, className: "max-w-[300px]", children: _jsxs("button", { type: "button", "aria-label": emoji ? `Click to ${selected ? 'remove' : 'react with'} ${label.replace(/^:|:$/g, '')}` : label, disabled: disabled, "data-discord-hovered": isDrawnHovered || undefined, className: cn('dc-focus-ring group/action flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[6px] p-0.5 enabled:hover:bg-dc-interactive-background-hover enabled:active:bg-dc-interactive-background-active disabled:cursor-default disabled:opacity-50', variant === 'danger' ? 'text-dc-text-feedback-critical' : 'text-dc-interactive-text enabled:hover:text-dc-interactive-text-active', selected && !disabled && 'bg-dc-interactive-background-selected text-dc-interactive-text-active', isDrawnHovered && 'bg-dc-interactive-background-hover', isDrawnHovered && variant !== 'danger' && 'text-dc-interactive-text-active', className), ...props, children: [emoji && _jsx(Emoji, { value: emoji, className: graphicClass }), icon && _jsx(Icon, { name: icon, size: 20, className: graphicClass })] }) }));
}
function TwoLines({ title, hint }) {
    return (_jsxs(_Fragment, { children: [_jsx("span", { className: "block text-dc-text-strong", children: title }), _jsx("span", { className: "block text-[12px]/[16px] font-normal", children: hint })] }));
}
export function MessageActionSeparator() {
    return _jsx("span", { className: "mx-1 my-0.5 h-6 w-px rounded-full bg-dc-border-subtle" });
}
