'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
export function SegmentedControl({ options, value, defaultValue = options[0]?.value, disabled, onChange, className, ...props }) {
    const [picked, setPicked] = useState(defaultValue);
    const name = useId();
    const current = value ?? picked;
    return (_jsx("div", { role: "radiogroup", className: cn('flex h-10 w-full items-center gap-1 rounded-[12px] border border-dc-border-subtle bg-dc-background-base-lowest p-1 font-dc text-[14px]/none font-medium', disabled && 'opacity-30', className), ...props, children: options.map((option) => (_jsx(Tooltip, { label: option.icon && !disabled ? option.label : '', children: _jsxs("label", { className: cn('dc-focus-ring flex h-8 flex-1 cursor-pointer items-center justify-center rounded-[8px] border border-transparent px-2 text-dc-text-subtle not-has-checked:hover:bg-dc-background-mod-subtle has-checked:border-dc-border-subtle has-checked:bg-dc-background-surface-high has-checked:text-dc-interactive-text-active has-disabled:cursor-not-allowed', !disabled && 'has-disabled:opacity-50'), children: [_jsx("input", { type: "radio", className: "sr-only", name: name, value: option.value, "aria-label": option.label, disabled: disabled || option.disabled, checked: option.value === current, onChange: () => {
                            setPicked(option.value);
                            onChange?.(option.value);
                        } }), option.icon ? _jsx(Icon, { name: option.icon, size: 16, className: "text-dc-interactive-icon" }) : option.label] }) }, option.value))) }));
}
