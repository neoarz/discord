'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cloneElement, isValidElement, useId } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
const LAYOUTS = {
    vertical: { box: '', labels: 'mb-2' },
    horizontal: { box: 'grid grid-cols-[auto_auto] gap-x-6', labels: '' },
};
function isControl(node) {
    return isValidElement(node);
}
/** A label with its control, in Discord's own windows. The one in an app's form is AppField. */
export function Field({ label, icon, badge, required, description, layout = 'vertical', helperText, error, success, trailing, disabled, className, children, ...props }) {
    const fieldId = useId();
    const { box, labels } = LAYOUTS[layout];
    const isHorizontal = layout === 'horizontal';
    const hasMessage = Boolean(error || success || helperText);
    const id = (isControl(children) && children.props.id) || fieldId;
    const messageId = error ? `${fieldId}-error` : `${fieldId}-message`;
    const describedBy = [
        isControl(children) && children.props['aria-describedby'],
        description && `${fieldId}-description`,
        hasMessage && messageId,
        trailing && `${fieldId}-trailing`,
    ].filter(Boolean).join(' ');
    const control = isControl(children)
        ? cloneElement(children, {
            id,
            ...(label && { 'aria-labelledby': `${fieldId}-label` }),
            ...(describedBy && { 'aria-describedby': describedBy }),
            ...(error && { 'aria-invalid': true, 'aria-errormessage': messageId }),
            ...(required && { required, 'aria-required': true }),
            ...(disabled && { disabled }),
        })
        : children;
    return (_jsxs("div", { className: cn('min-w-0 font-dc', box, isHorizontal && !description && 'items-center', className), ...props, children: [(label || description) && (_jsxs("div", { className: cn('flex min-w-0 flex-col gap-1', labels, disabled && 'opacity-50'), children: [label && (_jsxs("label", { id: `${fieldId}-label`, htmlFor: id, className: "text-[16px]/[20px] font-medium text-dc-text-strong", children: [icon && _jsx(Icon, { name: icon, size: 16, className: "-mb-px inline-block box-content pr-1 align-baseline text-dc-interactive-icon" }), label, required && _jsx("span", { className: "ml-1 inline-block font-normal text-dc-text-feedback-critical", "aria-hidden": true, children: "*" }), badge && _jsx("span", { className: "ml-1", children: badge })] })), description && _jsx("div", { id: `${fieldId}-description`, className: cn('text-[14px]/[18px] text-dc-text-subtle', isHorizontal && 'max-w-[70ch]'), children: description })] })), _jsxs("div", { className: cn('flex min-w-0 flex-col gap-1 [interpolate-size:allow-keywords]', isHorizontal && 'items-end'), children: [control, (hasMessage || trailing) && (_jsxs("div", { className: cn('grid grid-cols-[1fr_auto] items-start gap-3', isHorizontal && 'w-full gap-0 pt-1 contain-inline-size', disabled && 'opacity-50'), children: [_jsx("div", { id: messageId, className: "min-w-0", children: _jsx(FieldMessage, { helperText: helperText, error: error, success: success }) }), trailing && _jsx("div", { id: `${fieldId}-trailing`, className: "*:mt-0", children: trailing })] }))] })] }));
}
function FieldMessage({ helperText, error, success }) {
    const text = error || success;
    if (!text)
        return helperText && _jsx("div", { className: "text-[12px]/[16px] text-dc-text-subtle", children: helperText });
    return (_jsxs("div", { role: error ? 'alert' : undefined, className: cn('flex items-start gap-1 text-[12px]/[16px] motion-safe:animate-[dc-field-status_.3s_ease-in-out]', error ? 'text-dc-text-feedback-critical' : 'text-dc-text-feedback-positive'), children: [_jsx(Icon, { name: error ? 'circle-error' : 'circle-check', size: 16, className: "shrink-0" }), _jsx("span", { className: "min-w-0", children: text })] }));
}
