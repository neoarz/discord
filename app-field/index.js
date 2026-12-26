'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cloneElement, isValidElement, useId } from 'react';
import { cn } from '../utils.js';
function isControl(node) {
    return isValidElement(node);
}
export function AppField({ label, description, error, required, children, className }) {
    const hasError = error !== undefined;
    const labelId = useId();
    return (
    // Discord adds the space only above a TextInput.
    _jsxs("div", { "data-discord-app-field": true, className: cn("has-[input:is(:not([type]),[type='text'])]:pt-1", className), children: [_jsxs("div", { id: labelId, className: cn('text-[16px]/[20px] font-medium', hasError ? 'text-dc-text-feedback-critical' : 'text-dc-text-strong'), children: [label, hasError && _jsxs("span", { className: "text-[12px] italic", children: [_jsx("span", { className: "px-1", children: "-" }), error] }), required && !hasError && _jsx("span", { className: "pl-1 text-dc-text-feedback-critical", "aria-hidden": true, children: "*" })] }), description && _jsx("p", { className: "mt-2 text-[14px]/[20px] font-(--dc-weight-body) text-dc-text", children: description }), _jsx("div", { className: "mt-2", children: isControl(children) ? cloneElement(children, { 'aria-labelledby': labelId }) : children })] }));
}
