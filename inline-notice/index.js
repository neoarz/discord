'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
const VARIANTS = {
    info: { icon: 'circle-information', iconClass: 'text-dc-icon-feedback-info', boxClass: 'border-dc-inlinenotice-border-info bg-dc-background-feedback-mod-info' },
    success: { icon: 'circle-check', iconClass: 'text-dc-icon-feedback-positive', boxClass: 'border-dc-inlinenotice-border-positive bg-dc-background-feedback-mod-positive' },
    warning: { icon: 'warning', iconClass: 'text-dc-icon-feedback-warning', boxClass: 'border-dc-inlinenotice-border-warning bg-dc-background-feedback-mod-warning' },
    danger: { icon: 'circle-error', iconClass: 'text-dc-icon-feedback-critical', boxClass: 'border-dc-inlinenotice-border-critical bg-dc-background-feedback-mod-critical' },
};
/** A colored box inside a page or a modal. The bar on top of the window is a Notice. */
export function InlineNotice({ variant = 'info', title, actions, onClose, className, children, ...props }) {
    const { icon, iconClass, boxClass } = VARIANTS[variant];
    return (_jsx("div", { className: "@container/notice w-full overflow-hidden", children: _jsxs("div", { className: cn('flex items-start gap-4 rounded-[8px] border p-3 font-dc text-[14px]/[18px] font-normal text-dc-text-strong', boxClass, className), ...props, children: [_jsxs("div", { className: cn('flex min-w-0 flex-1 flex-col gap-3', !onClose && '@min-[424px]/notice:flex-row @min-[424px]/notice:items-center'), children: [_jsxs("div", { className: "flex min-w-0 flex-1 gap-2", children: [_jsx("span", { className: cn('flex h-[18px] shrink-0 items-center', iconClass), children: _jsx(Icon, { name: icon, size: 16 }) }), _jsxs("div", { className: "flex flex-col items-start gap-1 [&_a]:underline [&_ul]:mt-1 [&_ul]:list-disc [&_ul]:pl-4", children: [title !== undefined && _jsx("span", { className: "font-semibold", children: title }), _jsx("div", { children: children })] })] }), actions && _jsx("div", { className: cn('ml-6', !onClose && '@min-[424px]/notice:ml-0 @min-[424px]/notice:self-start'), children: actions })] }), onClose && (_jsx("span", { className: "flex h-[18px] shrink-0 items-center", children: _jsx(Button, { size: "sm", icon: "x-large", "aria-label": "Dismiss", onClick: onClose }) }))] }) }));
}
