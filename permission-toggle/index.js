'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
const CHOICES = [
    { value: 'deny', label: 'Deny', icon: 'x-small', className: 'rounded-l-[8px] text-dc-icon-feedback-critical has-checked:bg-dc-control-critical-primary-background has-checked:text-dc-control-critical-primary-text has-checked:hover:bg-dc-control-critical-primary-background-hover has-checked:active:bg-dc-control-critical-primary-background-active' },
    { value: 'passthrough', label: 'Passthrough', icon: 'slash', className: 'has-checked:bg-dc-interactive-background-selected has-checked:text-dc-interactive-icon-active' },
    { value: 'allow', label: 'Allow', icon: 'checkmark-large', className: 'rounded-r-[8px] text-dc-icon-feedback-positive has-checked:bg-dc-control-connected-background has-checked:text-dc-control-connected-text has-checked:hover:bg-dc-control-connected-background-hover has-checked:active:bg-dc-control-connected-background-active' },
];
export function PermissionToggle({ label, value, defaultValue = 'passthrough', disabled, onChange, className, ...props }) {
    const [picked, setPicked] = useState(defaultValue);
    const name = useId();
    return (_jsx("div", { role: "radiogroup", "aria-label": label, className: cn('box-border grid h-7 w-24 grid-flow-col rounded-[8px] border border-dc-border-muted', disabled && 'cursor-not-allowed opacity-50', className), ...props, children: CHOICES.map((choice) => (_jsxs("label", { className: cn('flex cursor-pointer has-disabled:cursor-not-allowed items-center justify-center bg-dc-background-base-low transition-colors duration-50 ease-in has-focus-visible:relative has-focus-visible:z-1 has-focus-visible:outline-4 has-focus-visible:outline-dc-focus-ring hover:bg-dc-interactive-background-hover hover:duration-150 hover:ease-out', choice.className), children: [_jsx("input", { type: "radio", className: "sr-only", name: name, "aria-label": choice.label, checked: (value ?? picked) === choice.value, disabled: disabled, onChange: () => {
                        setPicked(choice.value);
                        onChange?.(choice.value);
                    } }), _jsx(Icon, { name: choice.icon, size: 16 })] }, choice.value))) }));
}
