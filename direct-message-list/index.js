'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import groupDefault from '../assets/group-default.js';
import { cn, moveFocus } from '../utils.js';
import { AppTag } from '../app-tag/index.js';
import { DisplayName } from '../display-name/index.js';
import { Avatar, AvatarStatus } from '../avatar/index.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
import { Nameplate } from '../nameplate/index.js';
import { NumberBadge } from '../number-badge/index.js';
import { ServerTag } from '../server-tag/index.js';
import { Tooltip } from '../tooltip/index.js';
const TARGET = '[data-discord-direct-message]';
/** Put a QuickSwitcherButton first, then links, a separator, the heading and the conversations. */
export function DirectMessageList({ className, ...props }) {
    return (_jsx("nav", { "aria-label": "Direct Messages", className: cn('flex w-60 shrink-0 flex-col rounded-tl-[12px] border-t border-l border-dc-border-subtle bg-dc-background-base-lowest font-dc text-[16px]/[20px]', className), onKeyDown: (event) => moveFocus(event, TARGET), ...props }));
}
export function DirectMessageListEmpty() {
    return (_jsx("svg", { "aria-hidden": true, width: "184", height: "428", viewBox: "0 0 184 428", className: "box-content fill-dc-background-base-low p-4", children: Array.from({ length: 10 }, (_, index) => (_jsxs("g", { transform: `translate(0 ${index * 44})`, opacity: (10 - index) / 10, children: [_jsx("rect", { x: "40", y: "6", width: "144", height: "20", rx: "10" }), _jsx("circle", { cx: "16", cy: "16", r: "16" })] }, index))) }));
}
const ROW_CLASS = 'group/row relative mx-2 py-px';
const TILE_CLASS = 'relative isolate flex w-full rounded-[8px] text-dc-text-muted group-dc-hover/row:bg-dc-interactive-background-hover group-dc-hover/row:text-dc-interactive-text-hover group-active/row:bg-dc-interactive-background-selected group-active/row:text-dc-text has-[[data-discord-direct-message]:focus-visible]:outline-4 has-[[data-discord-direct-message]:focus-visible]:outline-dc-focus-ring';
const SELECTED_CLASS = 'bg-dc-interactive-background-selected text-dc-text';
const TARGET_CLASS = 'flex min-w-0 flex-1 cursor-pointer items-center pl-2 text-left outline-none';
/** Children go to the right, such as a Badge. */
export function DirectMessageListLink({ icon, label, selected, count = 0, hovered, children, className, ...props }) {
    return (_jsx("div", { className: ROW_CLASS, "data-discord-hovered": hovered || undefined, children: _jsx("div", { className: cn(TILE_CLASS, selected && SELECTED_CLASS), children: _jsxs("button", { type: "button", "data-discord-direct-message": "", "aria-current": selected && 'page', className: cn(TARGET_CLASS, 'gap-2 py-2 pr-4', className), ...props, children: [_jsx(Icon, { name: icon, size: 20, className: cn('mr-1 shrink-0 text-dc-icon-muted group-active/row:text-dc-icon-strong', selected && 'text-dc-icon-strong') }), _jsx("span", { className: "flex h-[22px] min-w-0 flex-1 items-center font-medium", children: _jsx("span", { className: "truncate", children: label }) }), children, count > 0 && _jsx(NumberBadge, { count: count })] }) }) }));
}
export function DirectMessageListSeparator() {
    return _jsx("hr", { className: "mx-2 mt-3 mb-3 border-t border-dc-border-subtle" });
}
const HEADER_BUTTON_CLASS = 'dc-focus-ring flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[4px] text-dc-icon-muted hover:text-dc-icon-subtle';
export function DirectMessageListHeader({ children = 'Direct Messages', onCreate, onMore }) {
    return (_jsxs("h2", { className: "group/header flex h-7 items-center justify-between pr-3 pb-1 pl-4 text-[14px]/[18px] font-medium text-dc-channels hover:text-dc-interactive-text-hover", children: [_jsx("span", { className: "truncate", children: children }), _jsxs("span", { className: "ml-2 flex shrink-0 gap-1", children: [_jsx(Tooltip, { label: "More", children: _jsx("button", { type: "button", "aria-label": "More", className: cn(HEADER_BUTTON_CLASS, 'opacity-0 group-focus-within/header:opacity-100 group-hover/header:opacity-100'), onClick: onMore, children: _jsx(Icon, { name: "more-horizontal", size: 16 }) }) }), _jsx(Tooltip, { label: "Create Message", children: _jsx("button", { type: "button", "aria-label": "Create Message", className: HEADER_BUTTON_CLASS, onClick: onCreate, children: _jsx(Icon, { name: "plus-medium", size: 16 }) }) })] })] }));
}
const MARKS = {
    pinned: { icon: 'pin', label: 'Pinned' },
    ignored: { icon: 'eye-slash', label: 'Ignored' },
    blocked: { icon: 'deny', label: 'Blocked' },
};
export function DirectMessageListItem({ user, status = 'offline', mobile, official, showAppTag, subtext = official && 'Official Discord Message', ...props }) {
    return (_jsx(Row, { name: user.name, nameStyle: user.nameStyle, picture: (active) => _jsx(Avatar, { "aria-label": user.name, src: user.avatar, status: official ? undefined : status, mobile: mobile, typing: props.typing, decoration: user.decoration, movingDecoration: active ? user.movingDecoration : undefined, showStatusTooltip: true }), tag: official ? _jsx(AppTag, { type: "official", size: "sm" }) : showAppTag && user.app && _jsx(AppTag, { verified: user.app === 'verified', size: "sm" }), closeLabel: "Close DM", subtext: subtext, ...props }));
}
function memberLabel(count) {
    if (count === 0)
        return 'No Members';
    return `${count.toLocaleString('en-US')} ${count === 1 ? 'Member' : 'Members'}`;
}
export function DirectMessageListGroup({ name, memberCount, image, users = [], status, subtext = memberLabel(memberCount), ...props }) {
    const [back, front] = users;
    return (_jsx(Row, { name: name, picture: !image && back && front ? _jsx(GroupAvatar, { back: back.avatar, front: front.avatar, status: props.typing ? 'online' : status, typing: props.typing }) : _jsx(Avatar, { src: image ?? groupDefault, status: props.typing ? 'online' : status, typing: props.typing }), closeLabel: "Leave Group", subtext: subtext, ...props }));
}
const STATUS_CUTOUT = 'radial-gradient(circle at 27px 27px, transparent 7.75px, #000 8.25px)';
const TYPING_CUTOUT = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill-rule='evenodd' d='M-32-32h96v96h-96zM19.5 19h16a8 8 0 0 1 0 16h-16a8 8 0 0 1 0-16z'/%3E%3C/svg%3E")`;
const FRONT_CUTOUT = 'radial-gradient(circle at 21.33px 21.33px, transparent 13.42px, #000 13.92px)';
function GroupAvatar({ back, front, status, typing }) {
    return (_jsxs("span", { className: "relative block size-8 shrink-0", children: [_jsxs("span", { className: "block size-full", style: { mask: status && (typing ? TYPING_CUTOUT : STATUS_CUTOUT) }, children: [_jsx("img", { className: "absolute top-0 left-0 size-[21.33px] rounded-full object-cover", style: { mask: FRONT_CUTOUT }, src: back, alt: "" }), _jsx("img", { className: "absolute right-0 bottom-0 size-[21.33px] rounded-full object-cover", src: front, alt: "" })] }), status && _jsx(AvatarStatus, { status: status, typing: typing, size: 10, className: cn('absolute bottom-0', typing ? '-right-[7.5px]' : 'right-0') })] }));
}
function Row({ name, nameStyle, picture, tag, serverTag, nameplate, closeLabel, subtext, activityIcon, selected, unread, mentionCount = 0, muted, mark, hovered, onClick, onClose, onWave }) {
    const [over, setOver] = useState(false);
    const highlighted = selected || hovered || over;
    const plate = highlighted && nameplate;
    const isQuiet = muted || mark === 'ignored' || mark === 'blocked';
    const isDimmed = isQuiet && !selected && !hovered;
    return (_jsxs("div", { className: ROW_CLASS, "data-discord-hovered": hovered || undefined, onMouseEnter: () => setOver(true), onMouseLeave: () => setOver(false), children: [unread && _jsx("span", { className: cn('absolute top-1/2 -left-2 h-2 w-1 -translate-y-1/2 rounded-r-[4px] bg-dc-interactive-text-active', isDimmed && 'opacity-30 group-hover/row:opacity-100') }), _jsxs("div", { className: cn(TILE_CLASS, unread && !isQuiet && 'text-dc-text-strong', selected && SELECTED_CLASS), children: [plate && _jsx(Nameplate, { ...plate, type: "direct-message", selected: selected, hovered: over || hovered }), _jsxs("button", { type: "button", "data-discord-direct-message": "", "aria-current": selected && 'page', className: cn(TARGET_CLASS, 'h-[42px] gap-3 overflow-hidden mask-r-from-[calc(100%-16px)] mask-r-to-100%'), onClick: onClick, children: [_jsx("span", { className: cn(isDimmed && 'opacity-30 group-hover/row:opacity-100'), children: typeof picture === 'function' ? picture(highlighted) : picture }), _jsxs("span", { className: "min-w-0 flex-1", children: [_jsxs("span", { className: "flex items-center", children: [_jsxs("span", { className: cn('truncate font-medium', unread && !isQuiet && '[@media(-webkit-max-device-pixel-ratio:1.5)]:dc-light:font-semibold'), children: [nameStyle ? _jsx(DisplayName, { font: nameStyle.font, effect: highlighted ? nameStyle.effect : undefined, colors: nameStyle.colors, animated: highlighted, className: "text-inherit", children: name }) : name, serverTag && _jsx(ServerTag, { ...serverTag, muted: isDimmed, className: cn('ml-1', isDimmed && 'group-hover/row:opacity-100') })] }), tag] }), subtext && (_jsxs("span", { className: "-mt-0.5 flex items-center gap-1 text-[12px]/[16px] font-medium", children: [activityIcon && _jsx(Icon, { name: activityIcon, size: 12, className: cn('shrink-0 text-dc-avatar-status-online', isDimmed && 'opacity-30 group-hover/row:opacity-100') }), _jsx("span", { className: "truncate", children: subtext })] }))] })] }), _jsxs("span", { className: cn('flex shrink-0 items-center justify-end pl-1', plate && 'min-w-8'), children: [mentionCount > 0 && _jsx(NumberBadge, { count: mentionCount, className: "mr-2 group-focus-within/row:hidden group-dc-hover/row:hidden" }), mark && _jsx(Icon, { name: MARKS[mark].icon, size: 16, role: "img", "aria-hidden": undefined, "aria-label": MARKS[mark].label, className: "mr-2 box-content group-focus-within/row:hidden group-dc-hover/row:hidden" }), onWave ? (_jsx(Tooltip, { label: `Wave to ${name}`, children: _jsx(Button, { variant: plate ? 'overlay-secondary' : 'secondary', size: "sm", className: "mr-[5px]", onClick: onWave, children: "\uD83D\uDC4B Wave" }) })) : (_jsx("button", { type: "button", "aria-label": closeLabel, className: cn('group/close dc-focus-ring mr-1 hidden size-6 cursor-pointer items-center justify-center rounded-[4px] group-focus-within/row:flex group-dc-hover/row:flex', !plate && 'opacity-70 hover:opacity-100 focus-visible:opacity-100'), onClick: onClose, children: _jsx("span", { className: cn('rounded-full p-px', plate && 'bg-black/22 opacity-90 backdrop-blur-[4px] group-hover/close:bg-black/33 group-hover/close:backdrop-blur-[10px] dc-light:bg-white/22 dc-light:group-hover/close:bg-white/33'), children: _jsx(Icon, { name: "x-small", size: 16, className: cn(plate && 'text-white/90 dc-light:text-black/90') }) }) }))] })] })] }));
}
