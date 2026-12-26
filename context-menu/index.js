'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Children, createContext, Fragment, isValidElement, use, useEffect, useId, useState } from 'react';
import { cn, copyText, moveFocus } from '../utils.js';
import { AvatarStatus } from '../avatar/index.js';
import { Badge } from '../badge/index.js';
import { Checkbox } from '../checkbox/index.js';
import { Emoji } from '../emoji/index.js';
import { Icon } from '../icon/index.js';
import { usePopoutClose } from '../popout/index.js';
import { Radio } from '../radio/index.js';
import { RoleCircle } from '../role-circle/index.js';
import { Spinner } from '../spinner/index.js';
import { Switch } from '../switch/index.js';
import { TextInput } from '../text-input/index.js';
import { ContextMenuSubmenu } from './context-menu-submenu.js';
const CloseContext = createContext(undefined);
function EmptyMenuItem() {
    const [isLeft, setIsLeft] = useState(false);
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
            return;
        const timer = setInterval(() => setIsLeft((left) => !left), 700);
        return () => clearInterval(timer);
    }, []);
    return (_jsx(ContextMenuItem, { disabled: true, className: "text-center", children: isLeft ? '\u266B \u2282(\uFF61\u25D5\u203F\u203F\u25D5\uFF61\u2282) \u266A' : '\u266B (\u3064\uFF61\u25D5\u203F\u203F\u25D5\uFF61)\u3064 \u266A' }));
}
// Fragments and empty groups do not count as rows between separators.
function menuRows(children) {
    return Children.map(children, (child) => {
        if (isValidElement(child) && child.type === ContextMenuSections && !child.props.sections.some((section) => section.some(Boolean)))
            return null;
        if (!isValidElement(child))
            return child;
        if (child.type === Fragment)
            return menuRows(child.props.children);
        if (child.type === ContextMenuGroup && !menuRows(child.props.children).length)
            return null;
        return child;
    }) ?? [];
}
/** The items, and the fields in a row of its own. Those of an open submenu are not part of it. */
const FOCUS_TARGETS = ':is([role^="menuitem"], [data-discord-menu-row] :is(input, button):enabled):not(:scope [role="menu"] *)';
const MENU_CLASS = 'rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-higher shadow-dc-high';
export function ContextMenu({ onClose, loading, className, children, ...props }) {
    const rows = menuRows(children);
    const closeParent = use(CloseContext);
    const closePopout = usePopoutClose();
    function close() {
        onClose?.();
        (closeParent ?? closePopout)?.();
    }
    function handleKeyDown(event) {
        moveFocus(event, FOCUS_TARGETS);
        if (event.key === 'Escape')
            close();
        if ((event.key !== 'Enter' && event.key !== ' ') || !(event.target instanceof HTMLElement) || !event.target.role?.startsWith('menuitem'))
            return;
        event.preventDefault();
        if (event.target.ariaDisabled !== 'true')
            event.target.click();
    }
    if (loading)
        return _jsx("div", { role: "menu", "aria-busy": true, className: cn(MENU_CLASS, 'flex w-fit min-w-[188px] justify-center p-4', className), ...props, children: _jsx(Spinner, {}) });
    return (_jsx("div", { role: "menu", onKeyDown: handleKeyDown, className: cn(MENU_CLASS, 'dc-scrollbar-thin max-h-[calc(100vh-32px)] w-fit max-w-[320px] min-w-[188px] overflow-x-hidden overflow-y-scroll py-2 ps-2 [scrollbar-gutter:stable]', className), ...props, children: _jsx(CloseContext, { value: close, children: rows.length === 0 ? _jsx(EmptyMenuItem, {}) : rows.map((row, index) => {
                const previous = rows[index - 1];
                if (isValidElement(row) && row.type === ContextMenuGroup && isValidElement(previous) && previous.type !== ContextMenuSeparator) {
                    return _jsxs(Fragment, { children: [_jsx(ContextMenuSeparator, {}), row] }, row.key);
                }
                return row;
            }) }) }));
}
const CONTROLS = {
    checkbox: { role: 'menuitemcheckbox', Control: Checkbox },
    radio: { role: 'menuitemradio', Control: Radio },
    switch: { role: 'menuitemcheckbox', Control: Switch },
};
const VARIANTS = {
    danger: 'text-dc-text-feedback-critical outline-none dc-hover:bg-dc-background-feedback-mod-critical',
    premium: '[&>svg]:text-dc-guild-boosting-pink dc-hover:[&>svg]:text-dc-interactive-text-active',
    'premium-gradient': 'text-dc-text-strong dc-hover:bg-[linear-gradient(270deg,var(--dc-premium-tier-2-pink-for-gradients),var(--dc-premium-tier-2-pink-for-gradients-2)_33.63%,var(--dc-premium-tier-2-purple-for-gradients))] dc-hover:text-white',
    success: 'text-dc-green-230 dc-hover:bg-dc-green-230 dc-hover:text-white active:bg-dc-green-360',
};
export function ContextMenuItem({ icon, iconStart, avatar, emoji, image, status, roleColor, subtext, hint, badge, variant, type, checked, defaultChecked = false, hovered, submenu, loading, copies, keepOpen, disabled, className, onClick, children, ...props }) {
    const closeMenu = use(CloseContext);
    const [isToggled, setIsToggled] = useState(defaultChecked);
    const isChecked = checked ?? isToggled;
    const { role = 'menuitem', Control } = type ? CONTROLS[type] : {};
    const iconClass = cn('shrink-0', !variant && 'text-dc-interactive-text group-dc-hover/item:text-dc-interactive-text-active');
    function handleClick(event) {
        if (type !== 'radio')
            setIsToggled(!isChecked);
        if (copies !== undefined)
            void copyText(copies);
        onClick?.(event);
        // An item that only opens a submenu does nothing itself.
        if (!type && !keepOpen && (!submenu || onClick))
            closeMenu?.();
    }
    const item = (_jsxs("div", { role: role, tabIndex: disabled ? -1 : 0, "aria-disabled": disabled, "aria-checked": type && isChecked, "aria-haspopup": submenu ? 'menu' : undefined, "data-discord-hovered": hovered || undefined, className: cn('group/item flex min-h-8 cursor-pointer items-center justify-between rounded-[4px] p-2 text-[14px]/[1.2857142857142858] font-medium', (!variant || variant === 'premium') && 'text-dc-text-strong -outline-offset-2 dc-hover:bg-dc-interactive-background-hover focus-visible:outline-2 focus-visible:outline-dc-border-focus', variant && VARIANTS[variant], type === 'switch' && 'gap-4', disabled && 'pointer-events-none opacity-50', className), onClick: disabled ? undefined : handleClick, ...props, children: [iconStart && _jsx(Icon, { name: iconStart, size: 20, className: cn('mr-2', iconClass) }), avatar && _jsx("img", { className: "mr-2 size-[18px] shrink-0 rounded-full object-cover", src: avatar, alt: "" }), emoji && _jsx(Emoji, { value: emoji, className: "mr-2 size-5 shrink-0" }), image && _jsx("img", { className: "mr-2 size-[18px] shrink-0 object-contain", src: image, alt: "" }), status && _jsx("span", { className: "mr-2 flex size-5 shrink-0 items-center justify-center", children: _jsx(AvatarStatus, { status: status, size: 10 }) }), _jsx(RoleCircle, { color: roleColor, className: "mr-3" }), _jsxs("span", { className: "min-w-0 flex-1", children: [_jsx("span", { className: cn('block', type !== 'switch' && 'truncate'), children: children }), subtext && _jsx("span", { className: "mt-0.5 block text-[12px]/[1.3333333333333333] font-normal text-dc-text-muted group-dc-hover/item:text-dc-text-subtle", children: subtext })] }), hint && _jsx("span", { className: "ml-2 flex max-h-[18px] shrink-0 items-center text-dc-interactive-text", children: hint }), badge && _jsx(Badge, { variant: "primary", className: "ml-2 shrink-0", children: badge }), loading && _jsx("span", { className: "ml-2 flex size-5 shrink-0 items-center justify-center", children: _jsx(Spinner, { type: "pulsing-ellipsis" }) }), icon && _jsx(Icon, { name: icon, size: 20, className: cn('ml-2', iconClass) }), Control && _jsx("span", { inert: true, className: cn('shrink-0', type !== 'switch' && 'ml-2'), children: _jsx(Control, { checked: isChecked, readOnly: true, disabled: disabled, className: "has-disabled:opacity-100" }) }), submenu && _jsx(Icon, { name: "chevron-small-right", size: 20, className: "ml-2 shrink-0 text-dc-text-muted group-dc-hover/item:text-dc-interactive-text-active" })] }));
    if (!submenu || submenu === true || disabled)
        return item;
    return _jsx(ContextMenuSubmenu, { trigger: item, open: hovered, children: submenu });
}
/** A row that is not an item, such as a Slider with a `label`, or buttons side by side. A click in it leaves the menu open. */
export function ContextMenuControl({ label, disabled, className, children, ...props }) {
    return (_jsxs("div", { "data-discord-menu-row": true, className: cn('text-[14px]/[1.2857142857142858] font-medium text-dc-text-strong', disabled && 'opacity-50', className), ...props, children: [label && _jsx("div", { className: "flex min-h-8 items-center truncate p-2", children: label }), label ? _jsx("div", { className: "relative -top-1 px-2", children: children }) : children] }));
}
export function ContextMenuInput({ label, disabled, ...props }) {
    const id = useId();
    return (_jsxs("div", { "data-discord-menu-row": true, className: cn('flex flex-col gap-2 p-2', disabled && 'opacity-50'), children: [_jsx("span", { id: id, className: "text-[14px]/[1.2857142857142858] font-medium text-dc-text-strong", children: label }), _jsx(TextInput, { "aria-labelledby": id, disabled: disabled, ...props })] }));
}
export function ContextMenuGroup({ label, children, ...props }) {
    return (_jsxs("div", { role: "group", "aria-label": label, ...props, children: [_jsx("div", { className: "flex min-h-8 items-center p-2 text-[14px]/[20px] font-medium text-dc-text-muted", children: label }), children] }));
}
export function ContextMenuSeparator() {
    return _jsx("div", { role: "separator", className: "m-2 border-b border-dc-border-subtle" });
}
export function ContextMenuSections({ sections, hoveredItem, onSelect }) {
    const shown = sections.map((section) => section.filter((entry) => typeof entry === 'object')).filter((section) => section.length > 0);
    return shown.map((section, index) => (_jsxs(Fragment, { children: [index > 0 && _jsx(ContextMenuSeparator, {}), section.map(({ label, ...item }) => _jsx(ContextMenuItem, { hovered: label === hoveredItem, keepOpen: Boolean(item.submenu), onClick: () => onSelect?.(label), ...item, children: label }, label))] }, section[0]?.label)));
}
