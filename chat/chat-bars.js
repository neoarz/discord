'use client';
import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useId } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
import { Spinner } from '../spinner/index.js';
export const HARD_SHADOW = 'shadow-[0_1px_0_#00000033,0_1.5px_0_#0000000a,0_2px_0_#0000000a] dc-light:shadow-[0_1px_0_#0000001f,0_1.5px_0_#0000000a,0_2px_0_#0000000a]';
export function ChatUnreadBar({ messageCount, estimated, since, onJump, onRead }) {
    const description = useId();
    return (_jsxs("div", { className: cn('absolute top-0 right-4 left-2 z-3 flex h-[34px] items-center rounded-b-[8px] border border-dc-border-subtle bg-dc-brand-500 px-4 text-[14px]/[18px] font-medium text-white active:pt-px active:shadow-none!', HARD_SHADOW), children: [_jsx("button", { type: "button", className: "dc-focus-ring h-full min-w-0 flex-auto cursor-pointer truncate pr-3 pl-1 text-left", "aria-label": "Jump to last unread message", "aria-describedby": description, onClick: onJump, children: _jsxs("span", { id: description, children: [messageCount, estimated && '+', " new ", messageCount === 1 && !estimated ? 'message' : 'messages', " since ", since] }) }), _jsx("div", { className: "flex overflow-hidden", children: _jsxs("button", { type: "button", className: "dc-focus-ring flex cursor-pointer items-center overflow-hidden rounded-[8px] px-2 py-1 font-semibold hover:bg-dc-control-secondary-background-hover", onClick: onRead, children: [_jsx("span", { className: "truncate", children: "Mark As Read" }), _jsx(Icon, { name: "chat-check", size: 16, className: "relative -top-px ml-2 shrink-0" })] }) })] }));
}
const BARS = {
    older: { text: 'You\'re Viewing Older Messages', action: 'Jump To Present' },
    reply: { text: 'You Are Viewing a Reply.', action: 'Jump To Original Message' },
    error: { text: 'Messages Failed To Load', action: 'Try Again' },
};
export function ChatBar({ type = 'older', loading, onAction, className }) {
    const { text, action } = BARS[type];
    const isError = type === 'error';
    return (_jsxs("div", { onClick: (event) => {
            event.stopPropagation();
            if (!loading)
                onAction?.();
        }, className: cn(!loading && 'cursor-pointer', 'absolute inset-x-0 bottom-7 z-2 mx-auto mb-2 flex min-h-11 w-max min-w-[284px] items-center rounded-[16px] border border-dc-border-normal bg-dc-background-surface-highest px-3 py-2 text-[14px]/[18px] font-medium text-dc-text shadow-dc-medium active:mb-[7px]', isError && 'bottom-21 border-dc-border-feedback-critical bg-dc-notice-background-critical px-2 py-1 text-dc-notice-text-critical active:-mb-px', className), children: [_jsx("span", { className: "min-w-0 flex-1 truncate pr-3 pl-1", children: text }), loading && _jsx(Spinner, { type: "pulsing-ellipsis", className: cn('mr-3', isError ? 'text-dc-notice-text-critical' : 'text-white') }), !loading && isError && _jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer rounded-[8px] bg-dc-control-secondary-background px-2 py-1 font-semibold hover:bg-dc-control-secondary-background-hover", children: action }), !loading && !isError && _jsx(Button, { variant: "primary", size: "sm", children: action })] }));
}
