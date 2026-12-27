'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
/** A native checkbox: use `defaultChecked`, or `checked` with `onChange`. Children are the label. */
export function Checkbox({ icon, description, subtle, children, className, onChange, ...props }) {
    const labelId = useId();
    const descriptionId = useId();
    const hasLabel = Boolean(children) || children === 0;
    const [isTouched, setIsTouched] = useState(false);
    return (_jsxs("label", { className: cn('group/checkbox dc-focus-ring relative flex cursor-pointer items-start gap-3 rounded-[8px] text-[16px]/[20px] text-dc-text-strong has-disabled:cursor-not-allowed has-disabled:opacity-50', className), children: [_jsx("input", { type: "checkbox", className: "peer sr-only", "aria-labelledby": hasLabel && !props['aria-label'] ? labelId : undefined, "aria-describedby": hasLabel && description ? descriptionId : undefined, ...props, onChange: (event) => {
                    setIsTouched(true);
                    onChange?.(event);
                } }), _jsxs("span", { className: cn('relative flex size-5 shrink-0 items-center justify-center rounded-[4px] border border-dc-checkbox-border bg-dc-checkbox-background text-white', 'peer-checked:border-dc-checkbox-border-selected peer-checked:bg-dc-background-brand', 'peer-enabled:peer-not-checked:group-hover/checkbox:border-dc-checkbox-border-hover peer-enabled:peer-checked:group-hover/checkbox:bg-dc-control-primary-background-hover'), children: [isTouched && _jsx("span", { className: "absolute size-[2.2px] animate-dc-dot-out rounded-full bg-current opacity-0 group-has-checked/checkbox:animate-dc-dot-in" }), _jsx(Icon, { name: "checkmark-small-bold", size: 18, className: cn('opacity-0 group-has-checked/checkbox:opacity-100', isTouched && 'animate-dc-check-out group-has-checked/checkbox:animate-dc-check-in') })] }), hasLabel && (_jsxs("span", { className: "min-w-0", children: [_jsxs("span", { id: labelId, className: "flex gap-1", children: [icon && _jsx(Icon, { name: icon, size: 20, className: "shrink-0 text-dc-icon-strong" }), _jsx("span", { className: cn('min-w-0', subtle && 'text-dc-text-subtle'), children: children })] }), description && _jsx("span", { id: descriptionId, className: "mt-1 block text-[14px]/[18px] text-dc-text-subtle", children: description })] }))] }));
}
