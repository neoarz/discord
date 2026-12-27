'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { HARD_SHADOW } from './chat-bars.js';
import safetyShieldImage from '../assets/safety-shield.js';
/** A warning about the other person in a direct message. Put it after the ChannelHeader in `header` of a Chat. */
export function ChatSafetyBanner({ title, image = safetyShieldImage, actions, onClose, children, className }) {
    return (_jsxs("div", { role: "status", className: cn('z-2 mx-4 mt-4 -mb-2 flex items-center gap-4 rounded-[6px] bg-dc-background-surface-high py-2 pr-3 pl-4 font-dc text-[14px]/[18px] text-dc-text-strong [@media(max-width:860px)]:basis-[min-content] [@media(max-width:860px)]:flex-wrap [@media(max-width:860px)]:p-4', HARD_SHADOW, className), children: [_jsxs("div", { className: "flex min-w-0 flex-auto items-center gap-4 [@media(max-width:860px)]:basis-[min-content]", children: [_jsx("img", { className: "size-8 shrink-0 object-contain", src: image, alt: "" }), _jsxs("div", { className: "min-w-0", children: [_jsx("h4", { className: "text-[16px]/[20px] font-semibold", children: title }), _jsx("p", { children: children })] })] }), actions && _jsx("div", { className: "flex items-center justify-end gap-2 [@media(max-width:860px)]:order-4 [@media(max-width:860px)]:w-full [@media(max-width:500px)]:grow", children: actions }), _jsx("button", { type: "button", "aria-label": "Dismiss", className: "dc-focus-ring cursor-pointer rounded-[4px] text-dc-text opacity-50 transition-opacity duration-200 hover:opacity-100 [@media(max-width:860px)]:ml-auto [@media(max-width:860px)]:self-start", onClick: onClose, children: _jsx(Icon, { name: "x-small", size: 24, className: "opacity-50 transition-opacity duration-200 hover:opacity-100" }) })] }));
}
