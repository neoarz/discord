'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Spinner } from '../spinner/index.js';
import { ServerWidgetLogo, ServerWidgetVoiceState } from './server-widget-art.js';
const SURFACE_CLASS = 'bg-dc-primary-700 dc-light:bg-white';
const LINK_CLASS = 'dc-focus-ring cursor-pointer rounded-[4px] transition-opacity duration-250 ease-out hover:opacity-60';
/** Children are ServerWidgetChannels, then a ServerWidgetMembers. */
export function ServerWidget({ onlineCount, loading, joinable = true, onJoin, className, children, ...props }) {
    return (_jsxs("section", { "aria-label": "Discord Widget", className: cn('flex h-[500px] w-[350px] flex-col overflow-hidden rounded-[5px] font-dc text-[14px]/[14px] text-white', className), ...props, children: [_jsxs("header", { className: "flex shrink-0 items-center justify-between bg-dc-brand-500 p-5", children: [_jsx("a", { href: "https://discord.com", target: "_blank", rel: "noreferrer", className: LINK_CLASS, children: _jsx(ServerWidgetLogo, {}) }), _jsxs("span", { children: [loading ? 0 : onlineCount, " ", !loading && onlineCount === 1 ? 'Member' : 'Members', " Online"] })] }), _jsx("div", { className: cn('min-h-0 flex-1 overflow-y-scroll p-5 [&::-webkit-scrollbar]:w-auto [&::-webkit-scrollbar-thumb]:bg-dc-opacity-white-8 dc-light:[&::-webkit-scrollbar-thumb]:bg-black/8', SURFACE_CLASS), children: loading ? _jsx(Spinner, { className: "h-full" }) : children }), _jsxs("footer", { className: cn('flex min-h-[30px] shrink-0 items-center py-1.5 pr-1.5 pl-5 shadow-[0_-1px_18px_var(--dc-opacity-black-20),0_-1px_0_var(--dc-opacity-black-20)]', SURFACE_CLASS), children: [_jsx("span", { className: "flex-1 text-[#8a8e94] opacity-50 dc-light:text-black dc-light:opacity-70", children: "Hangout with people who get it" }), !loading && joinable && _jsx("button", { type: "button", className: cn(LINK_CLASS, 'h-[30px] w-[120px] shrink-0 border border-[#212325] bg-dc-opacity-white-8 bg-clip-padding shadow-[inset_0_1px_0_var(--dc-opacity-white-4)] dc-light:text-black dc-light:opacity-70 dc-light:hover:opacity-70'), onClick: onJoin, children: "Join Discord" })] })] }));
}
export function ServerWidgetChannel({ name, children }) {
    return (_jsxs("div", { className: "mt-3 first:mt-0 [&:not(:has(+[data-channel]))]:mb-[30px]", "data-channel": true, children: [_jsx("h3", { className: "mb-3 text-[18px]/[18px] dc-light:text-[#8a8e94]", children: name }), children] }));
}
/** Everyone who is online. Children are ServerWidgetItems. */
export function ServerWidgetMembers({ children }) {
    return (_jsxs("div", { children: [_jsx("h3", { className: "mb-3 text-[#8a8e94] uppercase", children: "Members Online" }), children] }));
}
// The standalone widget uses Discord's earlier palette.
const STATUS_CLASSES = {
    online: 'bg-[#24934e] dc-light:bg-[#23a55a]',
    idle: 'bg-[#af7615] dc-light:bg-[#f0b232]',
    dnd: 'bg-[#da373c] dc-light:bg-[#f23f43]',
    offline: 'bg-[#80848e]',
};
export function ServerWidgetItem({ user, status, activity, muted, deafened }) {
    return (_jsxs("div", { className: "my-1.5 flex items-center pl-2.5", children: [_jsxs("span", { className: "relative mr-1 size-4 shrink-0", children: [_jsx("img", { className: "size-4 rounded-[8px]", src: user.avatar, alt: "" }), status && _jsx("span", { role: "img", "aria-label": status, className: cn('absolute right-0 bottom-0 size-1.5 rounded-[3px]', STATUS_CLASSES[status]) })] }), _jsx("span", { className: "min-w-0 flex-1 truncate text-[#8a8e94]", children: user.name }), activity && _jsx("span", { className: "min-w-0 flex-1 truncate text-right text-[#4e5058] dc-light:text-[#8a8e94] dc-light:opacity-50", children: activity }), (muted || deafened) && _jsxs("span", { className: "flex shrink-0 gap-2", children: [muted && _jsx(ServerWidgetVoiceState, { state: "muted" }), deafened && _jsx(ServerWidgetVoiceState, { state: "deafened" })] })] }));
}
