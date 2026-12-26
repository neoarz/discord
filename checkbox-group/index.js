'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { Checkbox } from '../checkbox/index.js';
/** Checkboxes below each other. Name it with `aria-label`. */
export function CheckboxGroup({ options, value, defaultValue = [], max = Infinity, disabled, onChange, className, ...props }) {
    const [picked, setPicked] = useState(defaultValue);
    const checked = value ?? picked;
    function toggle(option) {
        const next = checked.includes(option) ? checked.filter((other) => other !== option) : [...checked, option];
        setPicked(next);
        onChange?.(next);
    }
    return (_jsx("div", { role: "group", className: cn('flex flex-col gap-4 pt-2 pb-1', className), ...props, children: options.map((option) => (_jsx(Checkbox, { value: option.value, icon: option.icon, description: option.description, disabled: disabled || option.disabled || (checked.length >= max && !checked.includes(option.value)), checked: checked.includes(option.value), onChange: () => toggle(option.value), children: option.label }, option.value))) }));
}
