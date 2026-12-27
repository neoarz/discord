'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Fragment, useState } from 'react';
import { cn } from '../utils.js';
import { AppTag } from '../app-tag/index.js';
import { DisplayName } from '../display-name/index.js';
import { Icon } from '../icon/index.js';
import { MarkdownInline } from '../markdown/index.js';
import { Tooltip } from '../tooltip/index.js';
import automodHoverImage from '../assets/automod-hover.js';
import automodImage from '../assets/automod.js';
const RESULTS = {
    delete: { icon: 'trash', className: 'text-dc-text-muted' },
    completed: { icon: 'checkmark-large', className: 'text-dc-text-feedback-positive' },
    feedback: { icon: 'flag', className: 'text-dc-text-muted' },
};
const MESSAGE_ACTIONS = ['Actions', 'Report Issues', "Delete User's Message"];
export function SystemMessageAutomodLine({ compact, title, time, children, message, ...stopped }) {
    const [hovered, setHovered] = useState(false);
    return (_jsxs("div", { "data-discord-system-message": "", "data-discord-group": "", className: cn('relative mt-[17px] rounded-r-[4px] pr-6 pl-[72px] text-[16px]/[22px] font-(--dc-weight-body) text-dc-text hover:bg-dc-message-background-hover [[data-discord-system-message]+&]:mt-0', message ? 'py-1.5' : 'py-1', compact && 'mt-px pl-[1.05rem]'), onMouseEnter: () => setHovered(true), onMouseLeave: () => setHovered(false), children: [!compact && _jsx("img", { className: "absolute left-4 size-10 rounded-full", src: hovered ? automodHoverImage : automodImage, alt: "" }), _jsxs("div", { className: "w-fit max-w-full", children: [_jsxs("div", { className: "flex min-h-[22px] flex-wrap items-center whitespace-pre text-dc-text-strong", children: [_jsx("span", { className: "mr-1 font-semibold text-dc-text-brand", children: "AutoMod" }), _jsx(AppTag, { type: "official", size: "sm", className: "mr-1 ml-0" }), title, time && _jsx("time", { className: cn('ml-1 inline-block h-5 font-medium', compact ? 'text-[11px]/[22px] text-dc-text-muted' : 'text-[12px]/[22px] text-dc-chat-text-muted'), children: time })] }), children, message && _jsx(StoppedMessage, { compact: compact, ...message, ...stopped })] })] }));
}
function StoppedMessage({ compact, user, content, keyword, details = [], decision, actions = MESSAGE_ACTIONS, completed = [], selected, onJump, onAction }) {
    return (_jsxs(_Fragment, { children: [_jsx("div", { role: onJump ? 'button' : undefined, tabIndex: onJump ? 0 : undefined, className: cn('mt-1 rounded-t-[8px] bg-dc-background-base-lower p-3', compact && 'ml-[3.3rem]', onJump && 'dc-focus-ring cursor-pointer', selected && 'bg-dc-background-mod-normal'), onClick: onJump && ((event) => {
                    event.stopPropagation();
                    event.preventDefault();
                    onJump();
                }), onKeyDown: onJump && ((event) => {
                    if (event.target !== event.currentTarget || (event.key !== 'Enter' && event.key !== ' '))
                        return;
                    event.stopPropagation();
                    event.preventDefault();
                    onJump();
                }), children: _jsxs("div", { className: "relative -ml-2 min-h-11 py-0.5 pr-6 pl-[72px]", children: [_jsx("img", { className: "absolute left-4 mt-0.5 size-10 rounded-full object-cover", src: user.avatar, alt: "" }), _jsx("div", { className: "text-[16px]/[22px] font-(--dc-weight-link) text-dc-text-strong", children: _jsx(DisplayName, { roleColor: user.color, ...user.nameStyle, children: user.name }) }), _jsx("div", { className: "min-w-0 text-[16px]/[22px] whitespace-break-spaces wrap-break-word", children: _jsx(MarkedText, { content: content, keyword: keyword }) }), details.length > 0 && _jsx("div", { className: "flex items-center text-[12px]/[16px] font-medium text-dc-text-muted", children: _jsx(Dotted, { items: details, className: "mx-2" }) }), decision && _jsx("div", { className: "mt-1 rounded-[4px] bg-dc-background-mod-normal px-2 pt-1 pb-1.5 text-[12px]/[16px] font-medium", children: decision })] }) }), _jsx("div", { className: cn('rounded-b-[8px] bg-dc-background-base-lowest px-[18px] pt-0.5 pb-1', compact && 'ml-[3.3rem]'), children: _jsxs("div", { className: "-ml-2 flex items-center", children: [_jsx(Actions, { items: actions, onAction: onAction }), completed.length > 0 && (_jsx("div", { className: "ml-auto flex", children: completed.map(({ type, label }) => _jsx(Tooltip, { label: label, children: _jsx(Icon, { name: RESULTS[type].icon, size: 16, className: cn('box-content pl-1.5', RESULTS[type].className) }) }, type)) }))] }) })] }));
}
function MarkedText({ content, keyword }) {
    if (!keyword)
        return _jsx(MarkdownInline, { type: "automod", children: content });
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return content.split(new RegExp(`(?<!\\S)(${escaped})(?!\\S)`)).map((part, index) => (index % 2 === 1 ? _jsx("span", { className: "bg-dc-yellow-300/30", children: part }, index) : part && _jsx(MarkdownInline, { type: "automod", children: part }, index)));
}
const ALERTS = {
    raid: { icon: 'circle-error', className: 'text-dc-text-feedback-critical' },
    danger: { icon: 'chat-warning', className: 'text-dc-text-feedback-critical' },
    success: { icon: 'settings-info', className: 'text-dc-text-feedback-positive' },
    info: { icon: 'circle-error', className: 'text-dc-text' },
};
export function SystemMessageAlertCard({ title, variant = 'danger', details = [], actions = [], onAction, children }) {
    const { icon, className } = ALERTS[variant];
    return (_jsxs("div", { className: "mt-1 mb-3 flex flex-col overflow-hidden rounded-[8px] bg-dc-background-base-lower", children: [_jsxs("div", { className: "flex flex-col gap-2 p-3", children: [_jsxs("div", { className: "flex flex-col items-start gap-0.5", children: [_jsxs("div", { className: cn('flex items-center gap-1 text-[16px]/[20px] font-semibold', className), children: [_jsx(Icon, { name: icon, size: 16 }), title] }), details.length > 0 && _jsx("div", { className: "flex items-center gap-1 text-[12px]/[16px] font-medium", children: _jsx(Dotted, { items: details }) })] }), _jsx("div", { className: "text-[16px]/[20px] text-dc-text-muted", children: children })] }), actions.length > 0 && _jsx("div", { className: "bg-dc-background-mod-normal p-1 font-medium", children: _jsx(Actions, { items: actions, onAction: onAction }) })] }));
}
function Actions({ items, onAction }) {
    return (_jsx("div", { className: "flex items-center text-[12px]/[16px]", children: items.map((label, index) => (_jsxs(Fragment, { children: [index > 0 && _jsx(Dot, {}), _jsxs("span", { className: "flex p-2", children: [label === 'Actions' && _jsx(Icon, { name: "shield", size: 16, className: "mr-1 text-dc-background-brand" }), _jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-brand hover:underline", onClick: () => onAction?.(label), children: label })] })] }, label))) }));
}
export function SystemMessageEnabledBy({ user, onClick }) {
    return (_jsxs("span", { className: "flex items-center gap-1", children: ["Enabled by", _jsxs("button", { type: "button", className: "dc-focus-ring flex cursor-pointer items-center gap-[3px] rounded-[4px] whitespace-pre", onClick: onClick, children: [_jsx("img", { className: "size-4 rounded-full object-cover", src: user.avatar, alt: "" }), _jsx(DisplayName, { roleColor: user.color, ...user.nameStyle, children: `@${user.name}` })] })] }));
}
function Dotted({ items, className }) {
    return items.map((item, index) => (_jsxs(Fragment, { children: [index > 0 && _jsx(Dot, { className: className }), _jsx("span", { children: item })] }, index)));
}
function Dot({ className }) {
    return _jsx("span", { className: cn('size-1 shrink-0 rounded-full bg-dc-background-mod-subtle', className) });
}
