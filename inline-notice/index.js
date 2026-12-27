'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
const VARIANTS = {
    info: { label: 'Info', icon: 'circle-information', iconClass: 'text-dc-icon-feedback-info', boxClass: 'border-dc-inlinenotice-border-info bg-dc-background-feedback-mod-info' },
    success: { label: 'Success', icon: 'circle-check', iconClass: 'text-dc-icon-feedback-positive', boxClass: 'border-dc-inlinenotice-border-positive bg-dc-background-feedback-mod-positive' },
    warning: { label: 'Warning', icon: 'warning', iconClass: 'text-dc-icon-feedback-warning', boxClass: 'border-dc-inlinenotice-border-warning bg-dc-background-feedback-mod-warning' },
    danger: { label: 'Error', icon: 'circle-error', iconClass: 'text-dc-icon-feedback-critical', boxClass: 'border-dc-inlinenotice-border-critical bg-dc-background-feedback-mod-critical' },
};
/** A colored box inside a page or a modal. The bar on top of the window is a Notice. */
export function InlineNotice({ variant = 'info', hidden, title, actions, onClose, className, children, ...props }) {
    const statusId = useId();
    const descriptionId = useId();
    const { label, icon, iconClass, boxClass } = VARIANTS[variant];
    return (_jsx("div", { className: cn('@container/notice grid w-full', hidden ? 'invisible grid-rows-[0fr] [transition:grid-template-rows_150ms_ease-in_150ms,visibility_0s_300ms]' : 'grid-rows-[1fr] [transition:grid-template-rows_100ms_ease-out,visibility_0s]'), children: _jsx("div", { className: "min-h-0 overflow-hidden", children: _jsxs("div", { className: cn('flex items-start gap-4 rounded-[8px] px-3 font-dc text-[14px]/[18px] font-normal text-dc-text-strong transition-[padding-top,padding-bottom,border-width] *:transition-opacity', hidden ? 'border-0 py-0 delay-150 duration-150 ease-in *:opacity-0 *:duration-150 *:ease-in' : 'border py-3 duration-100 ease-out *:delay-100 *:duration-200 *:ease-out', boxClass, className), ...props, children: [_jsxs("div", { className: cn('flex min-w-0 flex-1 flex-col gap-3', !onClose && '@min-[424px]/notice:flex-row @min-[424px]/notice:items-center'), children: [_jsxs("div", { className: "flex min-w-0 flex-1 gap-2", children: [_jsx("span", { className: cn('flex h-[18px] shrink-0 items-center', iconClass), children: _jsx(Icon, { name: icon, size: 16 }) }), _jsxs("div", { className: "flex flex-col items-start gap-1 [&_a]:underline [&_ul]:mt-1 [&_ul]:list-disc [&_ul]:pl-4", children: [_jsxs("span", { id: statusId, className: "sr-only", children: [label, ":"] }), title !== undefined && _jsx("span", { id: descriptionId, className: "font-semibold", children: title }), _jsx("div", { id: title === undefined ? descriptionId : undefined, children: children })] })] }), actions && _jsx("div", { className: cn('ml-6', !onClose && '@min-[424px]/notice:ml-0 @min-[424px]/notice:self-start'), children: actions })] }), onClose && (_jsx("span", { className: "flex h-[18px] shrink-0 items-center", children: _jsx(Button, { size: "sm", icon: "x-large", "aria-label": "Dismiss", "aria-describedby": `${statusId} ${descriptionId}`, onClick: onClose }) }))] }) }) }));
}
