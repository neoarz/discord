'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { Markdown } from '../markdown/index.js';
export function MessagePreview({ userName, content, icon, iconPosition = 'end', variant, className, ...props }) {
    const iconElement = icon && _jsx(Icon, { name: icon, size: 12, className: "shrink-0" });
    return (_jsxs("div", { className: cn('flex min-w-0 items-center gap-1 overflow-hidden font-dc text-[12px]/[16px] text-dc-text-muted', variant === 'positive' && 'text-dc-text-feedback-positive', className), ...props, children: [iconPosition === 'start' && iconElement, _jsxs("div", { className: "min-w-0 truncate", children: [userName && `${userName}: `, _jsx(Markdown, { type: "preview", className: "inline text-[length:inherit]/[inherit] whitespace-nowrap text-inherit [&_.dc-emoji]:size-[1.25em]", children: content })] }), iconPosition === 'end' && iconElement] }));
}
