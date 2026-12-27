'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { DisplayName } from '../display-name/index.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
export function ChatBoxBar({ actions, closeLabel = 'Close', className, onClose, onTextClick, children, ...props }) {
    const Text = onTextClick ? 'button' : 'div';
    return (_jsxs("div", { className: cn('flex items-center pt-[3px] text-[14px]/[18px]', className), ...props, children: [_jsx("div", { className: "flex min-w-0 flex-1 pl-4", children: _jsx(Text, { type: onTextClick && 'button', className: cn('truncate', onTextClick && 'dc-focus-ring cursor-pointer rounded-[4px] text-start'), onClick: onTextClick, children: children }) }), _jsxs("div", { className: "mr-1 flex shrink-0 items-center", children: [actions, _jsx(ChatBoxCloseButton, { label: closeLabel, onClick: onClose })] })] }));
}
export function ChatBoxReplyBar({ user, mention, chainLength, onMentionChange, onClose, onOpen, onCreateThread }) {
    return (_jsxs("div", { children: [_jsxs(ChatBoxBar, { closeLabel: "Cancel reply", actions: mention !== undefined && (_jsxs(_Fragment, { children: [_jsx(Tooltip, { label: `Click to ${mention ? 'disable' : 'enable'} pinging the original author.`, children: _jsxs("button", { type: "button", role: "switch", "aria-label": "Mention", "aria-checked": mention, className: cn('dc-focus-ring flex cursor-pointer items-center gap-1 rounded-[4px] px-3 py-2 font-semibold', mention ? 'text-dc-text-link' : 'text-dc-text-muted'), onClick: () => onMentionChange?.(!mention), children: [_jsx(Icon, { name: "at", size: 16 }), mention ? 'ON' : 'OFF'] }) }), _jsx("span", { className: "h-5 w-px bg-dc-border-subtle" })] })), onClose: onClose, onTextClick: onOpen, children: ["Replying to ", _jsx(DisplayName, { roleColor: user.color, font: user.nameStyle?.font, className: "text-dc-text [font-weight:600]", children: user.name })] }), chainLength !== undefined && chainLength >= 3 && (_jsxs("button", { type: "button", className: "dc-focus-ring flex w-full cursor-pointer border-t border-dc-border-subtle py-[7px] text-start text-[14px]/[18px]", onClick: onCreateThread, children: [_jsxs("span", { className: "ml-4 truncate", children: ["Want to make it easier to follow this chain of ", Math.min(10, chainLength), " replies?"] }), _jsx("span", { className: "mx-2 font-semibold whitespace-nowrap text-dc-text-link", children: "Create Thread" })] }))] }));
}
/** Helps a new member through the first steps of a server. Pass it to `floatingBars`. */
export function ChatBoxWelcomeBar({ title, emoji, state = 'todo', channel = 'unknown-channel', onOpen }) {
    const isNext = state === 'next';
    const Bar = isNext ? 'button' : 'div';
    return (_jsxs(Bar, { type: isNext ? 'button' : undefined, className: cn('flex w-full items-center rounded-t-[8px] bg-dc-background-base-lowest p-4 text-start', isNext && 'dc-focus-ring cursor-pointer'), onClick: isNext ? onOpen : undefined, children: [_jsx("span", { className: "shrink-0", children: emoji ?? _jsx(Icon, { name: "text", size: 20, className: "box-content p-1 text-dc-channel-icon" }) }), _jsxs("span", { className: "ml-2 flex min-w-0 grow flex-col", children: [_jsx("span", { className: "text-[16px]/[20px] font-semibold text-dc-text-strong", children: isNext ? `Next: ${title}` : title }), _jsx("span", { className: cn('text-[10px]/[12px]', !isNext && 'text-dc-text-muted'), children: isNext ? `in ${channel}` : 'Send a message' })] }), state === 'done' && _jsx(Icon, { name: "circle-check", size: 20, className: "shrink-0 text-dc-status-positive" }), isNext && _jsx("span", { className: "flex size-5 shrink-0 items-center justify-center rounded-[10px] bg-dc-brand-500 text-white", children: _jsx(Icon, { name: "arrow-small-right", size: 16 }) })] }));
}
export function ChatBoxCloseButton({ label, className, ...props }) {
    return (_jsx("button", { type: "button", "aria-label": label, className: cn('dc-focus-ring shrink-0 cursor-pointer rounded-[4px] px-3 py-2 text-dc-interactive-text hover:text-dc-interactive-text-hover', className), ...props, children: _jsx(Icon, { name: "circle-x", size: 16, className: "block" }) }));
}
