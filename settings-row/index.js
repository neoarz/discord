'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { cloneElement, isValidElement, useId } from 'react';
import { cn } from '../utils.js';
import { Badge } from '../badge/index.js';
import { Icon } from '../icon/index.js';
import { Markdown } from '../markdown/index.js';
import { SelectOptionContent, selectValue } from '../select/index.js';
const ICON_VARIANTS = {
    default: 'bg-dc-background-mod-muted text-dc-text',
    success: 'bg-dc-background-feedback-mod-positive text-dc-icon-feedback-positive',
    warning: 'bg-dc-background-feedback-mod-warning text-dc-icon-feedback-warning',
    severe: 'bg-dc-opacity-orange-12 text-dc-orange-345',
    danger: 'bg-dc-background-feedback-mod-critical text-dc-icon-feedback-critical',
    muted: 'bg-dc-background-mod-muted text-dc-icon-muted',
};
const FIELD_LAYOUTS = {
    switch: 'flex justify-between gap-6',
    select: 'flex justify-between gap-6',
    field: 'flex flex-col gap-2',
};
export const SETTINGS_ROW_FLASH = "relative isolate before:pointer-events-none before:absolute before:-inset-x-3 before:-inset-y-2 before:-z-1 before:animate-[dc-settings-flash_2.25s_ease] before:rounded-[12px] motion-reduce:before:animate-[dc-settings-flash-reduced_2.25s]";
export function SettingsRow({ type = 'switch', flash, className, ...props }) {
    const rowClass = cn(flash && SETTINGS_ROW_FLASH, className);
    if (type === 'button' || type === 'link')
        return _jsx(WideRow, { ...props, className: rowClass, type: type });
    return _jsx(FieldRow, { ...props, className: rowClass, type: type });
}
export function SettingsRowBadge({ children }) {
    return typeof children === 'string' ? _jsx(Badge, { variant: "primary", children: children }) : children;
}
export function SettingsRowText({ children }) {
    return typeof children === 'string' ? _jsx("span", { className: "contents *:wrap-normal *:whitespace-normal [&_.dc-emoji]:size-[1.25em]", children: _jsx(Markdown, { children: children }) }) : children;
}
export function SettingsRowTextButton({ className, ...props }) {
    return _jsx("button", { type: "button", className: cn('cursor-pointer rounded-[4px] text-left text-dc-text-link dc-focus-ring hover:underline', className), ...props });
}
function isControl(node) {
    return isValidElement(node);
}
function FieldRow({ type, label, description, badge, disabled, helperText, error, notice, icon, flush, children, className }) {
    const id = useId();
    const descriptionId = description ? `${id}-description` : undefined;
    const helperId = helperText && !error ? `${id}-helper` : undefined;
    const errorId = error ? `${id}-error` : undefined;
    const describedBy = [descriptionId, helperId].filter(Boolean).join(' ');
    const control = isControl(children)
        ? cloneElement(children, {
            id,
            'aria-labelledby': `${id}-label`,
            ...(describedBy && { 'aria-describedby': describedBy }),
            ...(errorId && { 'aria-invalid': true, 'aria-errormessage': errorId }),
            ...(disabled && { disabled }),
        })
        : children;
    return (_jsxs("div", { className: cn('flex flex-col gap-3 font-dc', !flush && 'min-h-12 py-2', className), children: [_jsxs("div", { className: cn(FIELD_LAYOUTS[type], type !== 'field' && !description && 'items-center'), children: [_jsxs("div", { className: cn('flex min-w-0 flex-col gap-1', disabled && 'opacity-50'), children: [_jsxs("label", { id: `${id}-label`, htmlFor: id, className: cn('text-[16px]/[20px] font-medium text-dc-text-strong', type === 'switch' && (disabled ? 'cursor-not-allowed' : 'cursor-pointer')), children: [icon && _jsx(Icon, { name: icon, size: 16, className: "mr-1 -mb-px inline" }), label, badge && _jsx("span", { className: "ml-1", children: _jsx(SettingsRowBadge, { children: badge }) })] }), description && _jsx("div", { id: descriptionId, className: cn('text-[14px]/[18px] text-dc-text-subtle', type !== 'field' && 'max-w-[70ch]'), children: _jsx(SettingsRowText, { children: description }) }), type === 'switch' && _jsx(FieldMessage, { id: errorId ?? helperId, helperText: helperText, error: error, className: "mt-1" })] }), _jsxs("div", { className: cn('min-w-0', type === 'switch' && 'shrink-0', type === 'select' && 'w-min shrink-0'), children: [type === 'select' ? _jsx("div", { className: "[contain:inline-size]", children: control }) : control, type === 'select' && _jsx(SelectWidth, { ...(isControl(children) && children.props) }), type !== 'switch' && _jsx(FieldMessage, { id: errorId ?? helperId, helperText: helperText, error: error, className: cn(type === 'select' ? 'mt-2' : 'mt-1', disabled && 'opacity-50') })] })] }), notice] }));
}
/** Nothing to see: it makes a select as wide as its longest option, and half as wide again when several can be selected. */
function SelectWidth({ options = [], multiple, clearable }) {
    // The space beside a text in the open list: its check mark or check box, and the scroll bar of a long list.
    const paddingRight = (multiple ? 40 : 36) + (options.length > 5 ? 16 : 0);
    return (_jsx("div", { "aria-hidden": true, className: cn('invisible h-0 overflow-hidden text-[16px]/[20px]', clearable ? 'mr-18' : 'mr-12'), children: _jsx("div", { className: cn('w-max min-w-50', multiple && '[zoom:1.5]'), children: options.map((option) => _jsx("div", { className: "flex", style: { paddingRight }, children: _jsx(SelectOptionContent, { option: option }) }, selectValue(option))) }) }));
}
function FieldMessage({ id, helperText, error, className }) {
    if (error) {
        return (_jsxs("p", { id: id, role: "alert", className: cn('flex gap-1 text-[12px]/[16px] text-dc-text-feedback-critical', className), children: [_jsx(Icon, { name: "circle-error", size: 16, className: "shrink-0" }), error] }));
    }
    return helperText && _jsx("div", { id: id, className: cn('text-[12px]/[16px] text-dc-text-subtle', className), children: _jsx(SettingsRowText, { children: helperText }) });
}
function WideRow({ type, label, description, badge, icon, iconVariant = 'default', value, hovered, notice, onClick, children, className }) {
    const row = (_jsxs(_Fragment, { children: [icon && _jsx("span", { className: cn('flex size-12 shrink-0 items-center justify-center rounded-[8px]', ICON_VARIANTS[iconVariant]), children: _jsx(Icon, { name: icon }) }), _jsxs("span", { className: "flex grow flex-col justify-center gap-1", children: [_jsxs("span", { className: "flex gap-2 text-[16px]/[20px] font-medium text-dc-text-strong", children: [label, badge && _jsx(SettingsRowBadge, { children: badge })] }), description && _jsx("span", { className: "text-[14px]/[18px] text-dc-text-subtle", children: _jsx(SettingsRowText, { children: description }) })] }), (value || children || type === 'link') && (_jsxs("span", { className: cn('flex items-center justify-end', type === 'link' ? 'shrink-0 gap-3 whitespace-nowrap' : 'gap-4'), children: [value && _jsx("span", { className: "text-[16px]/[20px] font-medium text-dc-text", children: value }), children, type === 'link' && _jsx(Icon, { name: "chevron-large-right", className: "text-dc-interactive-icon" })] }))] }));
    const rowClass = cn('-mx-3 flex min-h-12 gap-3 rounded-[16px] p-3 text-left font-dc transition-colors duration-150', className);
    return (_jsxs(_Fragment, { children: [type === 'link' ? (_jsx("button", { type: "button", "data-discord-hovered": hovered || undefined, className: cn(rowClass, 'cursor-pointer dc-focus-ring hover:bg-dc-interactive-background-hover data-discord-hovered:bg-dc-interactive-background-hover'), onClick: onClick, children: row })) : (_jsx("div", { className: rowClass, children: row })), notice] }));
}
