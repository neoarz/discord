'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
export function ChatBoxNotice({ icon, image, iconSize = 32, title, description, children, className }) {
    return (_jsxs("div", { className: cn('mx-4 mb-4 flex justify-between overflow-hidden rounded-[4px] bg-dc-background-base-lowest p-3', className), children: [_jsxs("div", { className: "flex min-w-[100px] items-center", children: [image && _jsx("img", { className: "h-10 w-20 shrink-0", src: image, alt: "" }), icon && _jsx(Icon, { name: icon, size: iconSize, className: cn('shrink-0 text-dc-icon-feedback-critical', iconSize === 24 ? 'mr-4' : 'mr-2') }), _jsxs("div", { className: "flex min-w-0 flex-col gap-1", children: [_jsx("h2", { className: cn('text-[16px] font-semibold text-dc-text-strong', image ? 'leading-4' : 'leading-5'), children: title }), description && _jsx("p", { className: "text-[14px]/[14px]", children: description })] })] }), children && _jsx("div", { className: "ml-2 flex shrink-0 items-center justify-end gap-2 text-right text-[14px]/[18px]", children: children })] }));
}
export function ChatBoxTimeoutNotice({ remaining, onLearnMore }) {
    return (_jsx(ChatBoxNotice, { icon: "clock-warning", iconSize: 24, title: "Timed Out", description: _jsxs(_Fragment, { children: ["You can not chat, reply, react, or join voice channels during timeout. ", _jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline", onClick: onLearnMore, children: "Learn more" })] }), children: _jsx("span", { className: "font-semibold", children: remaining }) }));
}
export function ChatBoxTimeoutCard({ server, className, onClose }) {
    return (_jsxs("div", { className: cn('flex w-fit max-w-[408px] items-start gap-4 rounded-[8px] bg-dc-background-surface-high p-4 shadow-[0_8px_16px_rgb(0_0_0/24%),0_0_0_1px_rgb(0_0_0/16%)] dc-light:shadow-[0_8px_16px_rgb(0_0_0/16%),0_0_0_1px_rgb(0_0_0/8%)]', className), children: [_jsx("span", { className: "rounded-[8px] bg-dc-background-base-low p-2 text-dc-icon-feedback-critical", children: _jsx(Icon, { name: "clock-warning", size: 20 }) }), _jsxs("div", { children: [_jsx("h2", { className: "mb-1 text-[16px]/[20px] font-semibold text-dc-text-strong", children: "Timed Out" }), _jsxs("p", { className: "text-[14px]/[18px]", children: ["You received a timeout in ", server, "."] }), _jsx(Button, { variant: "primary", className: "mt-4", onClick: onClose, children: "Okay" })] })] }));
}
export function ChatBoxRequestNotice({ loading, onAccept, onDecline }) {
    return (_jsxs("div", { className: "mx-4 mb-6 flex items-center gap-4 rounded-[8px] border border-dc-input-border bg-dc-input-background p-3", children: [_jsx("p", { className: "min-w-0 flex-1 text-[16px]/[20px] font-medium text-dc-text-muted", children: "Accept the request to send a message, view attachments, and use links." }), _jsxs("div", { className: "flex shrink-0 gap-2", children: [_jsx(Button, { variant: "secondary", size: "sm", disabled: Boolean(loading), loading: loading === 'decline', onClick: onDecline, children: "Decline" }), _jsx(Button, { variant: "primary", size: "sm", disabled: Boolean(loading), loading: loading === 'accept', onClick: onAccept, children: "Accept DM" })] })] }));
}
export function ChatBoxPlaceholder() {
    return (_jsxs("div", { className: "mb-6 flex h-11 gap-2 px-4 *:rounded-[8px] *:bg-dc-background-mod-muted", children: [_jsx("span", { className: "flex-1" }), _jsx("span", { className: "w-11" })] }));
}
