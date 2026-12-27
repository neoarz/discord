'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { movePickerFocus } from '../theme-picker/index.js';
import { Icon } from '../icon/index.js';
const CHOICES = [
    { value: 'deny', label: 'Deny', icon: 'x-small', className: 'rounded-l-[8px] text-dc-icon-feedback-critical aria-checked:bg-dc-control-critical-primary-background aria-checked:text-dc-control-critical-primary-text aria-checked:hover:bg-dc-control-critical-primary-background-hover aria-checked:active:bg-dc-control-critical-primary-background-active' },
    { value: 'passthrough', label: 'Passthrough', icon: 'slash', className: 'aria-checked:bg-dc-interactive-background-selected aria-checked:text-dc-interactive-icon-active' },
    { value: 'allow', label: 'Allow', icon: 'checkmark-large', className: 'rounded-r-[8px] text-dc-icon-feedback-positive aria-checked:bg-dc-control-connected-background aria-checked:text-dc-control-connected-text aria-checked:hover:bg-dc-control-connected-background-hover aria-checked:active:bg-dc-control-connected-background-active' },
];
export function PermissionToggle({ label, value, defaultValue = 'passthrough', disabled, onChange, className, ...props }) {
    const [picked, setPicked] = useState(defaultValue);
    const selected = value ?? picked;
    return (_jsx("div", { role: "radiogroup", "aria-orientation": "horizontal", "aria-disabled": disabled, "aria-label": label, onKeyDown: movePickerFocus, className: cn('box-border grid h-7 w-24 grid-flow-col rounded-[8px] border border-dc-border-muted', disabled && 'cursor-not-allowed opacity-50', className), ...props, children: CHOICES.map((choice) => (_jsx("button", { type: "button", role: "radio", "aria-label": label ? `${label}, ${choice.label}` : choice.label, "aria-checked": selected === choice.value, tabIndex: selected === choice.value ? 0 : -1, disabled: disabled, className: cn('flex cursor-pointer items-center justify-center bg-dc-background-base-low transition-colors duration-50 ease-in focus-visible:relative focus-visible:z-1 focus-visible:outline-4 focus-visible:outline-dc-focus-ring hover:bg-dc-interactive-background-hover hover:duration-150 hover:ease-out disabled:cursor-not-allowed', choice.className), onClick: () => {
                if (selected === choice.value)
                    return;
                setPicked(choice.value);
                onChange?.(choice.value);
            }, children: _jsx(Icon, { name: choice.icon, size: 16 }) }, choice.value))) }));
}
