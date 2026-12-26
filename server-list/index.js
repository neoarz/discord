'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useId, useState } from 'react';
import { cn, moveFocus } from '../utils.js';
import { AvatarPile } from '../avatar-pile/index.js';
import { Icon } from '../icon/index.js';
import { NumberBadge } from '../number-badge/index.js';
import { ServerIcon } from '../server-icon/index.js';
import { Tooltip } from '../tooltip/index.js';
export function ServerList({ className, ...props }) {
    return _jsx("nav", { "aria-label": "Servers", className: cn('flex w-[72px] shrink-0 flex-col items-center gap-2 bg-dc-background-base-lowest pt-1 pb-2 font-dc', className), onKeyDown: (event) => moveFocus(event, 'button'), ...props });
}
const TOOLTIP_CLASS = 'translate-x-px text-start wrap-break-word text-[16px]/[20px] font-semibold';
function Row({ showPill = true, selected, unread, hovered, children }) {
    return (_jsxs("div", { className: "group/server relative flex w-full justify-center", "data-discord-hovered": hovered || undefined, children: [showPill && _jsx("span", { className: cn('absolute top-1/2 left-0 w-1 -translate-y-1/2 rounded-r-[4px] bg-dc-text-strong transition-[height] duration-200 ease-out', selected ? 'h-10' : ['h-0', unread && 'h-2', 'group-dc-hover/server:h-5']) }), children] }));
}
const MEDIA_ICONS = {
    voice: 'voice-normal',
    video: 'video',
    screen: 'screen',
    stage: 'stage',
    event: 'calendar',
    activity: 'apps',
};
const SIGN_CLASS = 'flex size-4 items-center justify-center rounded-full p-0.5 text-white';
function Badges({ mentionCount = 0, media, connected, quiet, upper, lower, children, size = 40 }) {
    const id = useId();
    const top = upper ?? (media && _jsx("span", { className: cn(SIGN_CLASS, connected ? 'bg-dc-status-positive' : 'bg-dc-icon-overlay-dark'), children: _jsx(Icon, { name: MEDIA_ICONS[media], size: 12 }) }));
    const bottom = mentionCount > 0 ? _jsx(NumberBadge, { count: mentionCount, className: cn(quiet && 'bg-dc-background-mod-strong') }) : lower;
    if (!top && !bottom)
        return children;
    const width = mentionCount < 10 ? 16 : mentionCount < 100 ? 22 : 30;
    return (_jsxs(_Fragment, { children: [_jsx("svg", { className: "absolute size-0", "aria-hidden": true, children: _jsxs("mask", { id: id, children: [_jsx("rect", { width: size, height: size, fill: "white" }), top && _jsx("circle", { cx: size - 8, cy: 8, r: 10 }), bottom && _jsx("rect", { x: size - width - 2, y: size - 18, width: width + 4, height: 20, rx: 10 })] }) }), _jsx("span", { className: "block", style: { mask: `url(#${id})` }, children: children }), top && _jsx("span", { className: "absolute top-0 right-0", children: top }), bottom && _jsx("span", { className: "absolute right-0 bottom-0", children: bottom })] }));
}
const OUTAGE_SIGN = (_jsx("span", { className: cn(SIGN_CLASS, 'bg-white text-dc-red-400'), children: _jsxs("svg", { className: "size-3 fill-current", viewBox: "0 0 12 12", "aria-hidden": true, children: [_jsx("path", { d: "M7.25 1H4.75V7.25H7.25V1Z" }), _jsx("path", { d: "M4.75 9.75C4.75 10.4167 5.33333 11 6 11C6.66667 11 7.25 10.4167 7.25 9.75C7.25 9.08333 6.66667 8.5 6 8.5C5.33333 8.5 4.75 9.08333 4.75 9.75Z" })] }) }));
const JOIN_REQUESTS = {
    pending: { icon: 'clock', className: 'bg-dc-icon-overlay-dark', label: 'Membership In Review' },
    rejected: { icon: 'x-small', className: 'bg-dc-red-400', label: 'Membership Rejected' },
    approved: { icon: 'checkmark-large', className: 'bg-dc-green-360', label: 'Membership Approved' },
    incomplete: { icon: 'pencil', className: 'bg-dc-icon-overlay-dark', label: 'Membership Incomplete' },
};
const ACTIVITIES = ['voice', 'screen', 'activity'];
export function ServerListItem({ name, src, round, badge, activities, unavailable, joinRequest, invitesPaused, note, selected, unread, hovered, onClick, ...badges }) {
    const request = joinRequest && JOIN_REQUESTS[joinRequest];
    const label = round ? name : (_jsxs(_Fragment, { children: [_jsxs("span", { className: "flex items-start gap-2", children: [badge && _jsx("span", { className: "grid size-5 shrink-0 place-items-center", children: badge }), _jsx("span", { className: "line-clamp-2 min-w-0", children: name })] }), invitesPaused && _jsx("span", { className: "mt-0.5 block text-[14px]/[18px] font-medium", children: "Invites paused for this server" }), request && _jsx("span", { className: "mt-2 mb-1 block text-[12px]/[16px] font-normal", children: request.label }), !request && activities && ACTIVITIES.map((key) => {
                const users = activities[key];
                return users?.length ? (_jsxs("span", { className: "mt-2 flex items-center gap-2", children: [_jsx(Icon, { name: key === 'screen' ? 'screen-arrow' : MEDIA_ICONS[key], size: 20, className: "text-dc-interactive-text" }), _jsx(AvatarPile, { users: users, max: 6 })] }, key)) : null;
            }), note && !request && _jsx("span", { className: cn('block text-[12px]/[16px] font-medium text-dc-text-muted', activities && 'mt-2'), children: note })] }));
    const lower = invitesPaused ? _jsx("span", { className: "flex size-4 items-center justify-center rounded-full bg-dc-background-mod-strong text-dc-interactive-text-active", children: _jsx(Icon, { name: "pause", size: 10 }) }) : request && _jsx("span", { className: cn(SIGN_CLASS, request.className), children: _jsx(Icon, { name: request.icon, size: 12 }) });
    return (_jsx(Row, { selected: selected, unread: unread, hovered: hovered, children: _jsx(Tooltip, { label: label, side: "right", className: TOOLTIP_CLASS, children: _jsx("button", { type: "button", "aria-label": name, className: cn('relative dc-focus-ring cursor-pointer focus-visible:outline-dc-blue-345 active:translate-y-px', round ? 'rounded-full' : 'rounded-[12px]'), onClick: onClick, children: _jsx(Badges, { upper: unavailable && OUTAGE_SIGN, lower: lower, ...badges, children: _jsx(ServerIcon, { name: name, src: src, style: round ? { clipPath: 'none' } : undefined, className: cn(round && 'rounded-full', 'leading-[1.2] transition-colors duration-150 ease-out group-dc-hover/server:bg-dc-background-brand group-dc-hover/server:text-white', selected && 'bg-dc-background-brand text-white') }) }) }) }) }));
}
const CORNERS_CLASS = 'rounded-[12px] [corner-shape:squircle] supports-[corner-shape:squircle]:rounded-[16px]';
export function ServerListButton({ icon, label, selected, hovered, onClick, ...badges }) {
    return (_jsx(Row, { showPill: icon !== 'circle-plus', selected: selected, hovered: hovered, children: _jsx(Tooltip, { label: label, side: "right", className: TOOLTIP_CLASS, children: _jsx("button", { type: "button", "aria-label": label, className: cn('relative dc-focus-ring cursor-pointer focus-visible:outline-dc-blue-345 active:translate-y-px', CORNERS_CLASS), onClick: onClick, children: _jsx(Badges, { ...badges, children: _jsx("span", { className: cn('flex size-10 items-center justify-center bg-dc-background-mod-subtle text-dc-text transition-colors duration-150 ease-out group-dc-hover/server:bg-dc-background-brand group-dc-hover/server:text-white', CORNERS_CLASS, selected && 'bg-dc-background-brand text-white'), children: _jsx(Icon, { name: icon, size: icon === 'clyde' ? 24 : 20 }) }) }) }) }) }));
}
const PREVIEW_CORNERS = ['rounded-[4px] rounded-tl-[13px]', 'rounded-[4px] rounded-tr-[13px]', 'rounded-[4px] rounded-bl-[13px]', 'rounded-[4px] rounded-br-[13px]'];
function folderLabel(servers) {
    let remaining = 64;
    const names = [];
    for (const { name } of servers) {
        if (names.length && name.length >= remaining)
            continue;
        names.push(name);
        remaining -= name.length;
    }
    if (names.length < servers.length)
        names.push('...');
    return names.join(', ') || 'Server Folder';
}
export function ServerListFolder({ name, color, servers, icon, defaultOpen = false, selected, unread, hovered, onOpenChange, children, ...badges }) {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const label = name || folderLabel(servers);
    function toggle() {
        setIsOpen(!isOpen);
        onOpenChange?.(!isOpen);
    }
    const style = { backgroundColor: color && `color-mix(in srgb, ${color}, transparent ${isOpen ? 85 : 60}%)` };
    return (_jsxs("div", { className: "relative flex w-full flex-col items-center", children: [isOpen && _jsx("span", { className: "absolute inset-y-0 left-3 w-12 rounded-[16px] border border-dc-border-muted bg-dc-background-mod-subtle", style: style }), _jsx(Row, { showPill: !isOpen, selected: selected, unread: unread, hovered: hovered, children: _jsx(Tooltip, { label: label, side: "right", className: TOOLTIP_CLASS, children: _jsx("button", { type: "button", "aria-label": label, "aria-expanded": isOpen, className: cn('relative dc-focus-ring focus-visible:outline-dc-blue-345 cursor-pointer', icon ? 'size-10 rounded-[12px]' : 'size-12 rounded-[16px]', icon && isOpen && 'my-1'), onClick: toggle, children: icon ? (_jsx(Badges, { ...(!isOpen && badges), children: _jsx("span", { className: "flex size-10 items-center justify-center rounded-[12px] bg-dc-background-mod-subtle text-dc-text transition-colors duration-200 ease-out hover:bg-dc-background-mod-normal", children: _jsx(Icon, { name: icon, size: 18 }) }) })) : isOpen ? (_jsx("span", { className: "m-1 flex size-10 items-center justify-center rounded-[12px] text-dc-background-brand hover:bg-dc-background-mod-subtle", style: { color }, children: _jsx(Icon, { name: "folder", size: 18 }) })) : (_jsx(Badges, { size: 48, ...badges, children: _jsx("span", { className: "flex size-12 flex-wrap content-start gap-0.5 rounded-[16px] bg-dc-background-mod-subtle p-1", style: style, children: servers.slice(0, PREVIEW_CORNERS.length).map((server, index) => _jsx(ServerIcon, { ...server, size: 20, style: { width: 19, height: 19 }, className: PREVIEW_CORNERS[index] }, server.name)) }) })) }) }) }), isOpen && _jsx("div", { className: "mt-1 mb-1 flex w-full flex-col items-center gap-2", children: children ?? servers.map((server) => _jsx(ServerListItem, { ...server }, server.name)) })] }));
}
export function ServerListSeparator() {
    return _jsx("span", { className: "h-px w-8 shrink-0 rounded-[1px] bg-dc-border-subtle" });
}
export function ServerListUnavailable({ count }) {
    const label = count === 1 ? 'other server is unavailable due to a temporary outage.' : 'other servers are unavailable due to a temporary outage.';
    return (_jsx(Tooltip, { label: _jsxs(_Fragment, { children: [_jsx("span", { className: "font-bold", children: count }), " ", label] }), side: "right", className: TOOLTIP_CLASS, children: _jsx("a", { href: "https://discordstatus.com", target: "_blank", rel: "noreferrer", "aria-label": `${count} ${label}`, className: "dc-focus-ring flex size-10 shrink-0 items-center justify-center rounded-[12px] border-2 border-dc-background-feedback-mod-critical bg-dc-background-base-low text-dc-interactive-text-active transition-colors duration-150 ease-out hover:bg-dc-background-feedback-mod-critical hover:text-dc-text-feedback-critical", children: _jsx(Icon, { name: "circle-error", size: 24 }) }) }));
}
