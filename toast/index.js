'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { serverInitials } from '../server-icon/index.js';
const VARIANTS = {
    success: { icon: 'circle-check', iconClass: 'text-dc-icon-feedback-positive', boxClass: 'border-dc-toast-success-border bg-dc-toast-success-background' },
    danger: { icon: 'circle-error', iconClass: 'text-dc-icon-feedback-critical', boxClass: 'border-dc-toast-critical-border bg-dc-toast-critical-background' },
};
export function Toast({ variant, icon, iconColor, avatar, server, image, emoji, children, className }) {
    const look = variant && VARIANTS[variant];
    const picture = !look && toastPicture({ avatar, server, image, emoji });
    const shownIcon = look?.icon ?? icon;
    return (_jsxs("div", { role: variant === 'danger' ? 'alert' : 'status', className: cn('relative inline-flex w-fit max-w-[280px] rounded-[12px] p-3 font-dc shadow-dc-high', look ? 'bg-dc-background-base-low' : 'bg-dc-background-surface-highest', className), children: [_jsx("span", { className: cn('absolute inset-0 rounded-[12px] border border-dc-border-normal', look?.boxClass) }), _jsxs("span", { className: "z-1 inline-flex items-center justify-center gap-2", children: [picture || (shownIcon && _jsx(Icon, { name: shownIcon, size: 18, style: look ? undefined : { color: iconColor }, className: cn('shrink-0 text-dc-icon', look?.iconClass) })), children !== '' && _jsx("span", { className: "line-clamp-2 text-[16px]/[20px] text-dc-text-strong", children: children })] })] }));
}
function toastPicture({ avatar, server, image, emoji }) {
    if (avatar)
        return _jsx("img", { className: "size-6 shrink-0 rounded-full object-cover", src: avatar, alt: "" });
    if (server?.iconUrl)
        return _jsx("img", { className: "size-6 shrink-0 rounded-[8px] object-cover", src: server.iconUrl, alt: "" });
    if (server) {
        const initials = serverInitials(server.name);
        return (_jsx("span", { "aria-hidden": true, className: "flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-[8px] bg-dc-background-base-lower text-dc-text", children: _jsx("span", { className: "min-w-0 truncate leading-[1.2]", style: { fontSize: initialsFontSize(initials.length) }, children: initials }) }));
    }
    if (image)
        return _jsx("img", { className: "size-6 shrink-0 object-contain", src: image, alt: "" });
    return emoji && _jsx("span", { className: "flex size-6 shrink-0 items-center justify-center overflow-hidden", children: _jsx("span", { className: "min-w-0 truncate text-[20px]/[24px] text-dc-text", children: emoji }) });
}
function initialsFontSize(length) {
    if (length <= 1)
        return 12;
    if (length <= 4)
        return 10;
    return length === 5 ? 7 : 5;
}
