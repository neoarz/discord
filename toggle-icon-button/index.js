'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { useState } from 'react';
import { cn, setFocusRing } from '../utils.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
const VARIANTS = {
    default: [
        'text-dc-togglebutton-icon enabled:hover:border-dc-control-secondary-border enabled:hover:bg-dc-control-secondary-background-hover enabled:active:border-dc-togglebutton-border-active enabled:active:bg-dc-control-secondary-background-active',
        'aria-pressed:border-dc-togglebutton-border-selected aria-pressed:bg-dc-togglebutton-background-selected aria-pressed:text-dc-togglebutton-icon-selected enabled:aria-pressed:hover:border-dc-togglebutton-border-selected enabled:aria-pressed:hover:bg-dc-togglebutton-background-selected-hover enabled:aria-pressed:active:border-dc-togglebutton-border-active enabled:aria-pressed:active:bg-dc-togglebutton-background-selected-active enabled:aria-pressed:active:text-dc-togglebutton-icon',
    ],
    danger: [
        'text-dc-togglebutton-critical-icon enabled:hover:border-dc-control-secondary-border enabled:hover:bg-dc-control-secondary-background-hover enabled:active:border-dc-togglebutton-critical-border-active enabled:active:bg-dc-control-secondary-background-active enabled:active:text-dc-togglebutton-critical-icon-selected',
        'aria-pressed:border-transparent aria-pressed:bg-dc-togglebutton-critical-background-selected aria-pressed:text-dc-togglebutton-critical-icon-selected enabled:aria-pressed:hover:border-transparent enabled:aria-pressed:hover:bg-dc-togglebutton-critical-background-selected-hover enabled:aria-pressed:active:border-dc-togglebutton-critical-border-active enabled:aria-pressed:active:bg-dc-togglebutton-background-selected-active',
    ],
    'icon-only': [
        'text-dc-togglebutton-icon-only-icon enabled:hover:border-dc-control-icon-only-border-hover enabled:hover:bg-dc-control-icon-only-background-hover enabled:hover:text-dc-togglebutton-icon-only-icon-hover enabled:active:bg-dc-control-icon-only-background-active',
        'aria-pressed:text-dc-togglebutton-icon-only-icon-selected',
    ],
};
const SIZES = {
    xs: { box: 'size-6 rounded-[4px]', icon: 12 },
    sm: { box: 'size-8 rounded-[8px]', icon: 16 },
    md: { box: 'size-10 rounded-[8px]', icon: 20 },
};
export function ToggleIconButton({ icon, selectedIcon = icon, label, variant = 'default', size = 'md', selected, defaultSelected = false, onSelect, onClick, className, onFocus, ...props }) {
    const [isPressed, setIsPressed] = useState(defaultSelected);
    const isSelected = selected ?? isPressed;
    const { box, icon: iconSize } = SIZES[size];
    const button = (_jsx("button", { type: "button", onFocus: (event) => {
            setFocusRing(event.currentTarget);
            onFocus?.(event);
        }, "aria-label": label, "aria-pressed": isSelected, className: cn('dc-focus-ring flex shrink-0 cursor-pointer items-center justify-center border border-transparent transition-colors duration-50 ease-in hover:duration-150 hover:ease-out disabled:cursor-not-allowed disabled:opacity-50', box, VARIANTS[variant], className), onClick: (event) => {
            setIsPressed(!isSelected);
            onSelect?.(!isSelected);
            onClick?.(event);
        }, ...props, children: _jsx(Icon, { name: isSelected ? selectedIcon : icon, size: iconSize }) }));
    return label ? _jsx(Tooltip, { label: label, children: button }) : button;
}
