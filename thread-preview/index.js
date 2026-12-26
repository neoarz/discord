'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { AppTag } from '../app-tag/index.js';
import { DisplayName } from '../display-name/index.js';
import { Icon } from '../icon/index.js';
import { Markdown } from '../markdown/index.js';
import { MESSAGE_ATTACHMENTS, messageDirection } from '../message/index.js';
const PLACEHOLDERS = { blocked: 'Blocked message', ignored: 'Ignored message', hidden: 'View in channel' };
const MOST_MESSAGES = 100_000;
export function ThreadPreview({ name, messageCount, lastMessage, time, className, ...props }) {
    const isEmpty = messageCount === 0;
    const count = typeof messageCount === 'number' && messageCount >= MOST_MESSAGES ? '100k+' : messageCount;
    function openWithKeyboard(event) {
        if (event.key !== 'Enter' && event.key !== ' ')
            return;
        event.preventDefault();
        event.currentTarget.click();
    }
    return (_jsxs("div", { "data-discord-thread": "", role: "button", tabIndex: 0, onKeyDown: openWithKeyboard, className: cn('dc-focus-ring group/thread mt-2 box-content w-fit max-w-[min(100%,480px)] min-w-0 cursor-pointer rounded-[4px] border border-dc-border-subtle bg-dc-background-surface-high p-2 text-[14px]/[18px] font-(--dc-weight-body)', className), ...props, children: [_jsxs("div", { className: "flex font-semibold", children: [_jsx("span", { className: "mr-2 truncate text-dc-text-strong", children: name }), _jsxs("span", { className: "shrink-0 text-dc-text-link group-hover/thread:underline", children: [isEmpty ? 'See Thread' : `${count} ${count === 1 ? 'Message' : 'Messages'}`, " \u203A"] })] }), _jsxs("div", { className: "mt-0.5 flex items-center overflow-hidden text-dc-text", children: [lastMessage ? _jsx(LastMessage, { ...lastMessage }) : _jsx("span", { className: "truncate", children: isEmpty ? 'There are no messages in this thread yet.' : 'There are no recent messages in this thread.' }), !lastMessage && !isEmpty && time && _jsx("span", { className: "ml-2 shrink-0 text-dc-text-muted", children: time })] })] }));
}
function LastMessage({ user, text, attachment, time, state }) {
    const media = !state && (attachment || !text) ? MESSAGE_ATTACHMENTS[attachment ?? 'image'] : undefined;
    return (_jsxs(_Fragment, { children: [_jsxs("span", { className: "flex h-[18px] min-w-0 items-center overflow-hidden", children: [_jsx("img", { className: "mr-2 size-4 shrink-0 rounded-full object-cover", src: user.avatar, alt: "" }), user.app && _jsx(AppTag, { verified: user.app === 'verified', className: "top-0 mr-1 ml-0" }), _jsx("span", { className: "mr-1 shrink-0 font-(--dc-weight-link) text-dc-text-strong opacity-64", children: _jsx(DisplayName, { roleColor: user.color, ...user.nameStyle, children: user.name }) }), state || !text ? (_jsx("span", { className: "truncate pr-0.5 italic", children: state ? PLACEHOLDERS[state] : media?.placeholder })) : (_jsx("div", { inert: true, className: "min-w-0 overflow-hidden", children: _jsx(Markdown, { type: "thread-preview", className: cn('overflow-hidden text-ellipsis whitespace-nowrap [&_code]:whitespace-pre [&_.dc-emoji]:size-[1.25em] [&_.dc-emoji]:align-text-top', messageDirection(text)), children: text }) })), media?.icon && _jsx(Icon, { name: media.icon, size: 20, className: "ml-1 shrink-0", style: { width: media.width } })] }), _jsx("span", { className: "ml-2 shrink-0 text-dc-text-muted", children: time })] }));
}
