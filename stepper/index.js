'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { TextInput } from '../text-input/index.js';
export function Stepper({ value, defaultValue, min = 0, max = Infinity, step = 1, disabled, onChange, className, ...props }) {
    const [picked, setPicked] = useState(defaultValue ?? min);
    const [draft, setDraft] = useState();
    const current = Math.min(max, Math.max(min, value ?? picked));
    const isDraft = draft !== undefined;
    function change(next) {
        const inside = Math.min(max, Math.max(min, next));
        setDraft(undefined);
        setPicked(inside);
        onChange?.(inside);
    }
    function type(text) {
        const next = parseInt(text, 10);
        if (text === '' || text === '-') {
            change(min);
            // An emptied field or a lone minus stays as typed until there is a number.
            setDraft(text);
        }
        else if (!Number.isNaN(next))
            change(next);
    }
    return (_jsxs("div", { role: "group", className: cn('flex w-fit items-center gap-1', className), ...props, children: [_jsx(Button, { size: "sm", icon: "minus", "aria-label": "Decrement", disabled: disabled || isDraft || current <= min, onClick: (event) => { event.stopPropagation(); change(current - step); } }), _jsx(TextInput, { inputMode: "numeric", "aria-label": props['aria-label'], className: "w-12", disabled: disabled, value: draft ?? current, onChange: ({ currentTarget }) => type(currentTarget.value) }), _jsx(Button, { size: "sm", icon: "plus-small", "aria-label": "Increment", disabled: disabled || isDraft || current >= max, onClick: (event) => { event.stopPropagation(); change(current + step); } })] }));
}
