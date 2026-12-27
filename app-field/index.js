'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { cloneElement, isValidElement, useId, useState } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { RadioGroup } from '../radio-group/index.js';
import { TextInput } from '../text-input/index.js';
function isControl(node) {
    return isValidElement(node);
}
export function AppField({ label, description, error, required, children, className }) {
    const hasError = error !== undefined;
    const labelId = useId();
    const control = isControl(children) ? cloneElement(children, { 'aria-labelledby': labelId }) : children;
    return (_jsxs("div", { "data-discord-app-field": true, className: cn(isControl(children) && children.type === TextInput && 'pt-1', className), children: [_jsxs("div", { id: labelId, className: cn('text-[16px]/[20px] font-medium', hasError ? 'text-dc-text-feedback-critical' : 'text-dc-text-strong'), children: [label, hasError && _jsxs("span", { className: "text-[12px] italic", children: [_jsx("span", { className: "px-1", children: "-" }), error] }), required && !hasError && _jsx("span", { className: "pl-1 text-dc-text-feedback-critical", "aria-hidden": true, children: "*" })] }), description && _jsx("p", { className: "mt-2 text-[14px]/[20px] font-(--dc-weight-body) text-dc-text", children: description }), _jsx("div", { className: "mt-2", children: !required && isValidElement(control) && control.type === RadioGroup ? _jsx(OptionalRadioGroup, { group: control }) : control })] }));
}
function OptionalRadioGroup({ group }) {
    const [picked, setPicked] = useState(group.props.defaultValue ?? '');
    const value = group.props.value ?? picked;
    function change(next) {
        setPicked(next);
        group.props.onChange?.(next);
    }
    return (_jsxs(_Fragment, { children: [cloneElement(group, { value, onChange: change }), _jsx("div", { "aria-hidden": !value, inert: !value, className: cn('flex justify-end overflow-hidden motion-safe:transition-all motion-safe:duration-200 motion-safe:ease-in-out', value ? 'mt-1 max-h-[100px]' : 'max-h-0 opacity-0'), children: _jsx(Button, { size: "sm", variant: "secondary", disabled: group.props.disabled, onClick: () => change(''), children: "Clear selection" }) })] }));
}
