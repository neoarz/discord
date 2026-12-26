'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Avatar } from '../avatar/index.js';
import { DisplayName } from '../display-name/index.js';
import { Icon } from '../icon/index.js';
import { Markdown } from '../markdown/index.js';
import { Tooltip } from '../tooltip/index.js';
const DOT_CLASS = 'mr-1 ml-3 size-1 shrink-0 rounded-full bg-dc-background-mod-strong';
/** Children go in the toolbar on the right. */
export function ChannelHeader({ name, icon = 'text', page, avatar, status, mobile, nameStyle, parentName, topic, controls, onAction, className, children, ...props }) {
    const title = nameStyle ? _jsx(DisplayName, { ...nameStyle, children: name }) : name;
    /** A link in the topic opens itself. */
    function openTopic(event) {
        if (event.target instanceof Element && !event.target.closest('a, button'))
            onAction?.('topic');
    }
    return (_jsxs("header", { className: cn('flex h-[49px] items-center border-b border-dc-border-subtle bg-dc-background-base-lower p-2 font-dc text-[16px]/[20px] text-dc-text', className), ...props, children: [_jsxs("div", { className: cn('relative flex min-w-0 flex-1 items-center overflow-hidden', page ? 'overflow-x-auto [scrollbar-width:none]' : 'after:absolute after:inset-y-0 after:right-0 after:w-2 after:bg-linear-to-r after:from-transparent after:to-dc-background-base-lower'), children: [avatar ? _jsx(Avatar, { src: avatar, size: 20, status: status, mobile: mobile, showStatusTooltip: true, className: "mx-2" }) : _jsx(Icon, { name: icon, size: 20, className: cn('mr-[9px] ml-[7px] shrink-0 text-dc-channel-icon', page && 'mr-1.5 ml-3.5') }), parentName && (_jsxs(_Fragment, { children: [_jsx("button", { type: "button", className: "dc-focus-ring shrink-0 cursor-pointer rounded-[4px] font-medium hover:text-dc-text-strong", onClick: () => onAction?.('parent'), children: parentName }), _jsx(Icon, { name: "chevron-small-right", size: 10, className: "mx-2 shrink-0 text-dc-icon-muted" }), icon !== 'forum' && _jsx(Icon, { name: "thread", size: 20, className: "mr-[9px] -ml-px shrink-0 text-dc-channel-icon" })] })), _jsx("h1", { className: "shrink-0 overflow-hidden font-medium whitespace-nowrap text-dc-text-strong", children: onAction ? _jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer rounded-[4px]", onClick: () => onAction('name'), children: title }) : title }), topic && (_jsxs(_Fragment, { children: [_jsx("span", { className: DOT_CLASS }), _jsx("div", { className: "ml-2 min-w-0 cursor-pointer", onClick: openTopic, children: _jsx(Markdown, { type: "topic", className: "truncate text-[14px]/[18px] font-medium text-dc-text-muted *:truncate", children: topic }) })] })), controls && _jsxs(_Fragment, { children: [_jsx("span", { className: DOT_CLASS }), controls] })] }), children && _jsx("div", { className: "flex max-w-full min-w-0 items-center gap-2 pl-2", children: children })] }));
}
const BADGE_CUTOUT = 'radial-gradient(circle at 15px 15px, transparent 4.75px, #000 5.25px)';
export function ChannelHeaderButton({ icon, label, side = 'bottom', selected, unread, count = 0, hovered, className, ...props }) {
    return (_jsx(Tooltip, { label: label, side: side, children: _jsxs("button", { type: "button", "aria-label": label, "data-discord-hovered": hovered || undefined, className: cn('dc-focus-ring relative flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] text-dc-icon-muted dc-hover:text-dc-icon-subtle disabled:cursor-default disabled:opacity-60', selected && 'text-dc-icon-strong dc-hover:text-dc-icon-strong', className), ...props, children: [_jsx(Icon, { name: icon, size: 20, style: unread || count > 0 ? { mask: BADGE_CUTOUT } : undefined }), unread && _jsx("span", { className: "absolute right-[7px] bottom-[7px] size-2 rounded-full bg-dc-background-brand" }), count > 0 && _jsx("span", { className: "absolute bottom-[3px] left-[19px] flex h-2.5 items-center justify-center rounded-[8px] bg-dc-background-feedback-notification text-[8px]/none font-semibold text-white", style: { width: 6 + 4 * String(count).length }, children: count })] }) }));
}
export function ChannelHeaderSeparator() {
    return _jsx("span", { className: "mx-1 h-6 w-px shrink-0 bg-dc-border-subtle" });
}
