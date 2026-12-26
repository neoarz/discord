'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { useId } from 'react';
import { cn } from '../utils.js';
import { Radio } from '../radio/index.js';
/** Radio buttons below each other. Name it with `aria-label`. */
export function RadioGroup({ options, value, defaultValue, disabled, onChange, className, ...props }) {
    const name = useId();
    return (_jsx("div", { role: "radiogroup", className: cn('flex flex-col gap-4 pt-2 pb-1', className), ...props, children: options.map((option) => (_jsx(Radio, { name: name, value: option.value, icon: option.icon, description: option.description, disabled: disabled || option.disabled, ...(value === undefined ? { defaultChecked: option.value === defaultValue } : { checked: option.value === value }), onChange: () => onChange?.(option.value), children: option.label }, option.value))) }));
}
