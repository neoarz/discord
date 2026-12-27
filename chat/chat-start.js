'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
export function ChatStart({ title, icon = 'text', avatar, subtitle, type = 'channel', actions, children, className }) {
    const isThread = type === 'thread';
    return (_jsxs("div", { className: cn('m-4 flex flex-col font-dc text-[16px]/[20px] text-dc-text', className), children: [avatar ? (_jsx("img", { className: "size-20 rounded-full object-cover", src: avatar, alt: "" })) : (_jsx("span", { className: cn('mt-4 flex size-17 items-center justify-center rounded-full bg-dc-background-mod-muted text-dc-icon-strong', isThread && 'size-16 bg-dc-background-mod-strong text-dc-icon-subtle'), children: _jsx(Icon, { name: icon, size: isThread ? 32 : 42 }) })), _jsx("h3", { className: "my-2 text-[32px]/[40px] font-bold wrap-break-word text-dc-text-strong", children: title }), subtitle && _jsx("h4", { className: "mb-5 text-[24px]/[32px] font-medium text-dc-text-strong", children: subtitle }), children && _jsx("div", { className: cn(!avatar && type === 'channel' && 'leading-[22px] font-(--dc-weight-body) whitespace-break-spaces wrap-break-word', isThread && 'mb-0.5'), children: children }), actions && _jsx("div", { className: cn('mt-3 flex flex-wrap items-center gap-2', type === 'group' ? 'mt-4' : avatar && 'mt-2'), children: actions })] }));
}
