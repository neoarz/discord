'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn, moveFocus } from '../utils.js';
import { AppTag } from '../app-tag/index.js';
import { Avatar } from '../avatar/index.js';
import { DisplayName } from '../display-name/index.js';
import { Icon } from '../icon/index.js';
import { Nameplate } from '../nameplate/index.js';
import { Tooltip } from '../tooltip/index.js';
export function MemberList({ className, ...props }) {
    return _jsx("aside", { className: cn('w-[265px] shrink-0 border-l border-dc-border-subtle bg-dc-background-base-lower pb-2.5 text-[16px]/[20px]', className), onKeyDown: (event) => moveFocus(event, '[data-discord-member]'), ...props });
}
const numberFormat = new Intl.NumberFormat('en-US');
export function MemberListGroup({ name, count, image, children }) {
    return (_jsxs("section", { children: [_jsxs("h3", { className: "flex pt-5 pr-1 pb-1 pl-4 text-[14px]/[18px] font-medium text-dc-channels", children: [image && _jsx("img", { className: "mr-1 size-4 shrink-0 object-contain", src: image, alt: "" }), _jsx("span", { className: "truncate", children: name }), _jsxs("span", { className: "shrink-0 whitespace-pre", children: [" \u2014 ", numberFormat.format(count)] })] }), children] }));
}
export function MemberListItem({ user, status = 'online', activity, activityIcon, group, owner, boostingSince, lostPermission, typing, mobile, nameplate, selected, hovered, onClick, children }) {
    const [over, setOver] = useState(false);
    const ownerLabel = group ? 'Group Owner' : 'Server Owner';
    const name = (_jsx("span", { className: cn('truncate font-medium', lostPermission && 'line-through'), children: group && user.nameStyle
            ? _jsx(DisplayName, { ...user.nameStyle, animated: over || hovered, children: user.name })
            : _jsx(DisplayName, { roleColor: user.color, font: user.nameStyle?.font, glowing: over || hovered, className: "text-inherit", children: user.name }) }));
    function openWithKeyboard(event) {
        if (event.target !== event.currentTarget || (event.key !== 'Enter' && event.key !== ' '))
            return;
        event.preventDefault();
        onClick?.();
    }
    return (_jsx("div", { role: "button", tabIndex: 0, onClick: onClick, onKeyDown: openWithKeyboard, onMouseEnter: () => setOver(true), onMouseLeave: () => setOver(false), "data-discord-member": "", "data-discord-hovered": hovered || undefined, className: cn('group/member dc-focus-ring mx-2 cursor-pointer rounded-[8px] py-px -outline-offset-4', status === 'offline' && !selected && 'opacity-30 dc-hover:opacity-100'), children: _jsxs("div", { className: cn('relative isolate flex min-h-10 items-center rounded-[8px] px-2 py-1 text-dc-channels group-dc-hover/member:bg-dc-interactive-background-hover group-dc-hover/member:text-dc-interactive-text-hover group-active/member:text-dc-interactive-text-active group-active/member:bg-dc-interactive-background-active', nameplate && 'pr-8', selected && 'bg-dc-interactive-background-selected text-dc-interactive-text-active group-dc-hover/member:bg-dc-interactive-background-selected'), children: [nameplate && _jsx(Nameplate, { ...nameplate, type: "list", selected: selected, hovered: over || hovered }), _jsx(Avatar, { "aria-label": user.name, src: user.avatar, status: status === 'offline' ? undefined : status, typing: typing, mobile: mobile, decoration: user.decoration, movingDecoration: over || hovered || selected ? user.movingDecoration : undefined, showStatusTooltip: true, className: "mr-3" }), _jsxs("div", { className: "min-w-0", children: [_jsxs("div", { className: "flex items-center", children: [lostPermission ? _jsx(Tooltip, { label: lostPermission, children: name }) : name, children && _jsx("span", { className: "my-px ml-1 flex shrink-0", children: children }), user.app && _jsx(AppTag, { verified: user.app === 'verified', size: "sm" }), owner && !lostPermission && _jsx(Tooltip, { label: ownerLabel, children: _jsx(Icon, { name: "crown", size: 14, role: "img", "aria-hidden": undefined, "aria-label": ownerLabel, className: "ml-1 shrink-0 text-dc-text-feedback-warning" }) }), boostingSince && _jsx(Tooltip, { label: `Server boosting since ${boostingSince}`, children: _jsx(Icon, { name: "boost-gem", size: 14, role: "img", "aria-hidden": undefined, "aria-label": `Server boosting since ${boostingSince}`, className: "relative -top-px ml-[3px] shrink-0 text-dc-guild-boosting-pink" }) })] }), activity && (_jsxs("div", { className: "-mt-0.5 flex items-center gap-1 text-[12px]/[16px] font-medium", children: [activityIcon && _jsx(Icon, { name: activityIcon, size: 12, className: "shrink-0 text-dc-avatar-status-online" }), _jsx("span", { className: "truncate", children: activity })] }))] })] }) }));
}
const PULSE_CLASS = 'animate-pulse [animation-delay:-1.5s] [animation-duration:3s] [animation-timing-function:ease-in-out]';
const SKELETON_WIDTHS = ['62%', '45%', '70%', '54%', '48%', '66%'];
export function MemberListSkeleton() {
    return (_jsxs("div", { "aria-hidden": true, children: [_jsx("div", { className: cn(PULSE_CLASS, 'mt-5 mb-1 ml-4 h-3 w-2/5 rounded-[8px] bg-dc-background-base-low') }), SKELETON_WIDTHS.map((width) => (_jsxs("div", { className: cn(PULSE_CLASS, 'ml-2 flex h-11 items-center px-2 py-1'), children: [_jsx("span", { className: "mr-2.5 size-8 shrink-0 rounded-full bg-dc-background-base-low" }), _jsx("span", { className: "h-3.5 rounded-[8px] bg-dc-background-base-low", style: { width } })] }, width)))] }));
}
