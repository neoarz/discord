'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
export { ChatBar, ChatUnreadBar } from './chat-bars.js';
export { ChatSafetyBanner } from './chat-safety-banner.js';
export { ChatServerStart } from './chat-server-start.js';
export { ChatSkeleton } from './chat-skeleton.js';
export { ChatStart } from './chat-start.js';
/** Everything right of the channel list. Set its height with `className`. The messages start at the bottom. */
export function Chat({ header, bars, typingIndicator, chatBox, sidebar, className, children, ...props }) {
    const [isScrolledUp, setIsScrolledUp] = useState(false);
    return (_jsxs("section", { className: cn('flex min-w-0 flex-col overflow-hidden bg-dc-background-base-lowest font-dc text-dc-text', className), ...props, children: [header, _jsxs("div", { className: "flex min-h-0 flex-1", children: [_jsxs("div", { className: "flex min-w-0 flex-1 flex-col bg-dc-background-base-lower", children: [_jsxs("div", { className: "relative z-0 flex min-h-0 flex-1", children: [_jsx(ChatMessages, { onScroll: ({ currentTarget }) => setIsScrolledUp(currentTarget.scrollTop < -1), children: children }), _jsx("div", { className: cn('pointer-events-none absolute right-4 bottom-0 left-0 z-1 h-4 bg-linear-to-b from-transparent to-dc-background-base-lower', typingIndicator && (isScrolledUp ? 'h-24 to-[72px]' : 'h-8 to-[8px]')) }), bars] }), chatBox && (_jsxs("div", { className: "relative -mt-4 shrink-0", children: [typingIndicator && _jsx("div", { className: "absolute inset-x-2 -top-6 z-1", children: typingIndicator }), chatBox] }))] }), sidebar] })] }));
}
/** `column-reverse` keeps the newest message in view without a script. */
function ChatMessages({ onScroll, children }) {
    return (_jsx("div", { role: "group", tabIndex: -1, onScroll: onScroll, className: "dc-scrollbar not-hover:[&::-webkit-scrollbar-thumb]:bg-transparent [&::-webkit-scrollbar-track]:mb-9 flex min-w-0 flex-1 flex-col-reverse overflow-x-hidden overflow-y-auto outline-none", children: _jsx("div", { role: "log", "aria-label": "Messages", className: "pb-10 not-has-data-discord-group:pb-9", children: children }) }));
}
