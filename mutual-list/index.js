'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from 'react';
import { cn } from '../utils.js';
import { Avatar, AVATAR_STATUS_LABELS } from '../avatar/index.js';
import { AvatarPile } from '../avatar-pile/index.js';
import { DisplayName } from '../display-name/index.js';
import { Nameplate } from '../nameplate/index.js';
import { ServerBadge } from '../server-badge/index.js';
import { ServerIcon, serverInitials } from '../server-icon/index.js';
import { ServerPile } from '../server-pile/index.js';
import { ServerTag } from '../server-tag/index.js';
export function MutualList({ className, ...props }) {
    return _jsx("div", { className: cn('grid grid-cols-[minmax(0,1fr)] font-dc', className), ...props });
}
const ROW = 'group/row dc-focus-ring relative isolate my-px flex w-full cursor-pointer items-center rounded-[4px] p-1 text-left text-[16px]/[20px] font-medium text-dc-text dc-hover:bg-dc-user-profile-background-hover';
export function MutualListFriend({ user, status, subtext, serverTag, nameplate, hovered, onClick }) {
    const description = useId();
    const [hasPointer, setHasPointer] = useState(false);
    const label = status ? `${user.name}, ${AVATAR_STATUS_LABELS[status]}, view profile` : `${user.name}, view profile`;
    return (_jsxs("button", { type: "button", "aria-label": label, "aria-describedby": subtext ? description : undefined, "data-discord-hovered": hovered || undefined, className: cn(ROW, nameplate && 'pr-8'), onClick: onClick, onMouseEnter: () => setHasPointer(true), onMouseLeave: () => setHasPointer(false), children: [nameplate && _jsx(Nameplate, { ...nameplate, hovered: true, className: "hidden group-dc-hover/row:block" }), _jsx(Avatar, { src: user.avatar, decoration: user.decoration, movingDecoration: hovered || hasPointer ? user.movingDecoration : undefined, size: 40, status: status ?? 'online', className: "mr-2.5" }), _jsxs("span", { className: "min-w-0 flex-1", children: [_jsxs("span", { className: "flex items-center", children: [_jsx("span", { className: "truncate", children: _jsx(DisplayName, { font: user.nameStyle?.font, className: "text-inherit", children: user.name }) }), serverTag && _jsx(ServerTag, { ...serverTag, className: "mt-0 ml-1" })] }), subtext && _jsx("span", { id: description, className: "block truncate text-[12px]/[16px]", children: subtext })] })] }));
}
const INITIALS_SIZES = [16, 16, 14, 14, 12, 10, 8];
export function MutualListServerItem({ server: { name, image, badge, nickname, avatar, displayName }, hovered, onClick }) {
    const description = useId();
    const secondary = nickname || (avatar && displayName);
    return (_jsxs("button", { type: "button", "aria-label": `${name}, go to server`, "aria-describedby": secondary || avatar ? description : undefined, "data-discord-hovered": hovered || undefined, className: ROW, onClick: onClick, children: [_jsxs("span", { className: "relative mr-2.5 shrink-0", children: [_jsx(ServerIcon, { name: name, src: image, className: cn('rounded-[12px]', !image && 'bg-dc-brand-500 text-white'), style: { clipPath: 'none', fontSize: INITIALS_SIZES[Math.min(serverInitials(name).length, 6)] } }), badge && _jsx(ServerBadge, { type: badge, className: "absolute -right-0.5 -bottom-0.5 origin-bottom-right scale-[0.875]" })] }), _jsxs("span", { className: "min-w-0 flex-1", children: [_jsx("span", { className: "block truncate", children: name }), (secondary || avatar) && (_jsxs("span", { id: description, className: "flex items-center text-[12px]/[16px]", children: [avatar && _jsx("img", { className: "mr-1 size-4 shrink-0 rounded-full object-cover", src: avatar, alt: "" }), _jsx("span", { className: "truncate", children: secondary })] }))] })] }));
}
export function MutualListSkeleton({ count = 10, type = 'friend' }) {
    return Array.from({ length: count }, (_, index) => (_jsxs("div", { "aria-hidden": true, className: "my-px -ml-1 flex items-center gap-2.5 p-1 *:bg-dc-text *:opacity-8", children: [_jsx("span", { className: cn('size-10 shrink-0', type === 'friend' ? 'rounded-full' : 'rounded-[16px]') }), _jsx("span", { className: "mt-[3px] ml-1 h-4 w-[135px] rounded-[8px]" })] }, index)));
}
export function MutualListEmpty({ title, children, className }) {
    return (_jsxs("div", { className: cn('m-auto flex max-w-80 flex-col gap-2 py-4 text-center font-dc', className), children: [_jsx("h3", { className: "text-[16px]/[20px] font-medium text-dc-text-strong", children: title }), children && _jsx("p", { className: "text-[14px]/[18px] text-dc-text", children: children })] }));
}
export function mutualListLabel(count, noun) {
    if (count === 0)
        return `No Mutual ${noun}s`;
    return `${count} Mutual ${noun}${count === 1 ? '' : 's'}`;
}
export function MutualListSummary({ friends = [], friendCount = friends.length, servers = [], serverCount = servers.length, onSelect, className }) {
    if (friendCount === 0 && serverCount === 0)
        return null;
    const hasBoth = friendCount > 0 && serverCount > 0;
    const link = 'group/link dc-focus-ring flex cursor-pointer items-center gap-1 rounded-[4px] py-1';
    return (_jsxs("div", { className: cn('flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-dc text-dc-interactive-text', hasBoth ? 'text-[12px]/[16px]' : 'text-[14px]/[18px]', className), children: [friendCount > 0 && (_jsxs("button", { type: "button", className: link, onClick: () => onSelect?.('friends'), children: [_jsx(AvatarPile, { "aria-hidden": true, users: friends.slice(0, 3), size: 16 }), _jsx("span", { className: "group-hover/link:underline group-focus-visible/link:underline", children: mutualListLabel(friendCount, 'Friend') })] })), hasBoth && _jsx("span", { className: "size-1 rounded-full bg-dc-interactive-text" }), serverCount > 0 && (_jsxs("button", { type: "button", className: link, onClick: () => onSelect?.('servers'), children: [friendCount === 0 && servers.length > 0 && (_jsx(ServerPile, { servers: servers, size: 16, showCount: false, showNames: false })), _jsx("span", { className: "group-hover/link:underline group-focus-visible/link:underline", children: mutualListLabel(serverCount, 'Server') })] }))] }));
}
