'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { Emoji } from '../emoji/index.js';
import { Icon } from '../icon/index.js';
import { RolePill } from '../role-pill/index.js';
import { ServerBadge } from '../server-badge/index.js';
import { ServerIcon } from '../server-icon/index.js';
import { EventCardStatus } from '../event-card/index.js';
import { Markdown, MarkdownInline } from '../markdown/index.js';
import { ServerTag } from '../server-tag/index.js';
import { TextButton } from '../text-button/index.js';
import { Tooltip } from '../tooltip/index.js';
import { InviteBox, InviteTarget, InviteText } from './invite-box.js';
import { InviteGames, InviteServerBadge } from './invite-server.js';
export { InviteChannel, InviteStream } from './invite-channel.js';
export { InviteExpired, InviteResolving } from './invite-expired.js';
export { InviteTemplate } from './invite-template.js';
const COLLAPSED_HEIGHT = 292;
const EXPANDED_EXTRA = 84;
export function Invite({ serverName, iconUrl, badge, boosts, tag, banner, accentColor, onlineCount, memberCount, established, description, games = [], traits = [], roles = [], joined, missingRoles, application, applied, loading, defaultExpanded = false, onOpenServer, onAction, className }) {
    const detailsRef = useRef(null);
    const [detailsHeight, setDetailsHeight] = useState(0);
    const [isExpanded, setIsExpanded] = useState(defaultExpanded);
    useLayoutEffect(() => {
        const details = detailsRef.current;
        if (!details)
            return;
        const observer = new ResizeObserver(() => setDetailsHeight(details.clientHeight));
        observer.observe(details);
        return () => observer.disconnect();
    }, []);
    const isLong = detailsHeight > COLLAPSED_HEIGHT;
    const isCollapsed = isLong && !isExpanded;
    const details = (_jsxs(_Fragment, { children: [_jsx("div", { className: "h-[72px] bg-dc-guild-profile-banner-background bg-cover bg-center", style: bannerStyle(banner, accentColor) }), _jsx("span", { className: "relative -mt-[34px] ml-4 flex size-[70px] items-center justify-center rounded-[21px] bg-dc-background-surface-highest", children: _jsx(ServerIcon, { name: serverName, src: iconUrl, size: 64, className: "rounded-[19px]" }) }), _jsxs("div", { className: "my-2 px-4 text-dc-text-subtle", children: [_jsxs("div", { className: "flex items-center gap-1", children: [_jsx("strong", { className: "truncate text-[16px]/[20px] font-semibold text-dc-text-strong", children: _jsx(InviteTarget, { onClick: isLong && joined ? onOpenServer ?? onAction : undefined, children: serverName }) }), _jsx(InviteServerBadge, { badge: badge, boosts: boosts }), tag && _jsx(ServerTag, { ...tag })] }), _jsx(InviteCounts, { onlineCount: onlineCount, memberCount: memberCount }), _jsxs("span", { className: "block", children: ["Est. ", established] })] }), description || games.length > 0 || traits.length > 0 ? (_jsxs("div", { className: "mb-4 flex flex-col gap-4 px-4 wrap-anywhere", children: [description && _jsx("p", { className: "text-dc-text-subtle", children: description }), _jsx(InviteGames, { games: games }), traits.length > 0 && _jsx(InviteTraits, { traits: traits })] })) : _jsx("div", { className: "h-2" }), roles.length > 0 && (_jsxs("div", { className: "mb-4 px-4", children: [_jsx("span", { className: "mb-1 block font-semibold", children: "Roles Granted" }), _jsx("div", { className: "flex flex-wrap gap-1", children: roles.map(({ name, color }) => _jsx(RolePill, { color: color, className: "h-6 border-0 bg-dc-background-base-lowest p-1 font-medium text-dc-text [&>:first-child]:mr-2 [&_.truncate]:mr-0.5 [&_.truncate]:max-w-[200px]", children: name }, name)) })] }))] }));
    return (_jsxs("section", { "aria-label": serverName, className: cn('relative box-content w-[300px] overflow-hidden rounded-[16px] border border-dc-border-subtle bg-dc-background-surface-high text-[14px]/[18px]', isLong && 'motion-safe:transition-[height] motion-safe:duration-200 motion-safe:ease-[ease]', isCollapsed && 'cursor-pointer has-[.peer:focus-visible]:outline-4 has-[.peer:focus-visible]:outline-dc-focus-ring', className), style: { height: isLong ? (isExpanded ? detailsHeight + EXPANDED_EXTRA : COLLAPSED_HEIGHT) : undefined }, onClick: () => isCollapsed && setIsExpanded(true), children: [isCollapsed && _jsx("button", { type: "button", "aria-label": "Expand", "aria-expanded": false, className: "peer sr-only", onClick: (event) => { event.stopPropagation(); setIsExpanded(true); } }), _jsx("div", { ref: detailsRef, className: "flow-root", children: details }), isLong && isExpanded && _jsx("div", { className: "mx-4", children: _jsx(TextButton, { variant: "secondary", size: "xs", onClick: (event) => { event.stopPropagation(); setIsExpanded(false); }, children: "Hide Details" }) }), _jsxs("div", { className: cn(isLong && 'absolute inset-x-0 bottom-0 z-1'), children: [isCollapsed && _jsx("div", { className: "h-12 bg-linear-to-b from-transparent to-dc-background-surface-high" }), _jsx("div", { className: cn('bg-dc-background-surface-high px-4 pb-4', isCollapsed && 'pt-2'), onClick: (event) => event.stopPropagation(), children: _jsx(Button, { variant: "success", size: "sm", fullWidth: true, loading: loading, onClick: onAction, children: serverButton({ joined, missingRoles, roles, applied, application }) }) })] })] }));
}
function serverButton({ joined, missingRoles, roles = [], applied, application }) {
    if (joined)
        return missingRoles && roles.length > 0 ? 'Accept' : 'Go to Server';
    if (applied)
        return 'View Application Status';
    return application ? 'Apply to Join' : 'Join';
}
function InviteTraits({ traits }) {
    const measurements = useRef(null);
    const [visible, setVisible] = useState(traits.length);
    useLayoutEffect(() => {
        const row = measurements.current;
        if (!row)
            return;
        const measure = () => {
            const width = row.getBoundingClientRect().width;
            const sizes = Array.from(row.children, (item) => item.getBoundingClientRect().width);
            const more = sizes.pop() ?? 0;
            let used = 0;
            let secondLine = false;
            let count = 1;
            for (const [index, size] of sizes.entries()) {
                if (size > width)
                    continue;
                const reserve = secondLine && index < sizes.length - 1 ? more + 4 : 0;
                if (Math.round(used + size + reserve) >= Math.round(width)) {
                    if (secondLine)
                        break;
                    secondLine = true;
                    used = 0;
                }
                count = index + 1;
                used += size + 4;
            }
            setVisible(count);
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(row);
        for (const item of row.children)
            observer.observe(item);
        return () => observer.disconnect();
    }, [traits]);
    const items = traits.map(({ label, emoji }, index) => (_jsxs("span", { className: "flex max-w-[268px] shrink-0 items-center gap-1 rounded-[16px] border border-dc-border-subtle px-2 py-1 text-dc-text transition-colors duration-200 hover:border-dc-border-strong", children: [emoji && _jsx(Emoji, { value: emoji, className: "size-4 shrink-0" }), _jsx("span", { className: "truncate", children: label })] }, index)));
    const more = (count) => _jsxs("span", { className: "block shrink-0 rounded-[16px] border border-dc-border-subtle px-2 py-1 whitespace-nowrap", children: ["+ ", count, " more"] });
    return (_jsxs("div", { className: "relative flex flex-wrap gap-1", children: [_jsxs("div", { ref: measurements, "aria-hidden": true, className: "invisible absolute inset-0 flex items-start overflow-clip", children: [items, more(Number('1' + traits.length))] }), items.slice(0, visible), visible < items.length && _jsx(Tooltip, { label: _jsx("span", { className: "flex flex-wrap gap-1", children: items.slice(visible) }), children: more(items.length - visible) })] }));
}
function bannerStyle(banner, color = 'var(--dc-guild-profile-banner-background)') {
    if (banner)
        return { backgroundImage: `url(${banner})` };
    return { background: `radial-gradient(105.43% 127.05% at 50.1% 127.05%, lab(from ${color} calc(l + 31.5) a b) 20.65%, ${color} 85.16%)` };
}
export function InviteCounts({ onlineCount, memberCount, className }) {
    return (_jsxs("span", { className: cn('flex flex-wrap gap-x-2', className), children: [_jsxs("span", { className: "flex items-center gap-1", children: [_jsx("span", { className: "size-2 rounded-full bg-dc-text-status-online" }), onlineCount.toLocaleString('en-US'), " Online"] }), _jsxs("span", { className: "flex items-center gap-1", children: [_jsx("span", { className: "size-2 rounded-full bg-dc-text-status-offline" }), countOf(memberCount, 'Member')] })] }));
}
const countOf = (count, noun) => `${count.toLocaleString('en-US')} ${noun}${count === 1 ? '' : 's'}`;
const MOST_AVATARS = 3;
export function InviteGroup({ name, iconUrl, users, joined, own, loading, onJoin, onViewAll, className }) {
    const openGroup = joined ? onJoin : undefined;
    const members = countOf(users.length, 'Member');
    const shown = users.length > MOST_AVATARS ? users.slice(0, MOST_AVATARS - 1) : users;
    return (_jsxs(InviteBox, { title: own ? 'You sent an invite to' : "You've been invited to", className: className, children: [_jsxs("div", { className: "flex w-full items-center gap-3", children: [iconUrl && _jsx(InviteTarget, { onClick: openGroup, label: name, children: _jsx("img", { className: "size-12 shrink-0 rounded-full object-cover", src: iconUrl, alt: "" }) }), _jsxs("div", { className: "min-w-0", children: [_jsx("strong", { className: "mb-1 block truncate text-[16px]/[20px] font-medium text-dc-text-strong", children: _jsx(InviteTarget, { onClick: openGroup, children: name }) }), _jsx("span", { className: "block text-[14px]/[16px] font-medium text-dc-text-muted", children: users.length > 0 ? _jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer rounded-[4px] hover:underline", onClick: onViewAll, children: members }) : members })] }), _jsxs("span", { className: "ml-auto flex shrink-0 items-center", children: [shown.map((user) => (_jsx("span", { className: "-mr-2 last:mr-0 not-last:mask-[radial-gradient(circle_at_40px_16px,transparent_18px,#000_18.5px)]", children: _jsx(Tooltip, { label: user.name, children: _jsx("img", { className: "block size-8 rounded-full object-cover", src: user.avatar, alt: user.name }) }) }, user.name))), users.length > shown.length && _jsxs("button", { type: "button", "aria-label": `View all (${users.length - shown.length})`, className: "dc-focus-ring flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-full bg-dc-background-base-lowest px-2.5 text-[14px]/[18px] font-medium text-dc-interactive-text hover:text-dc-interactive-text-hover", onClick: onViewAll, children: ["+", users.length - shown.length] })] })] }), _jsx(Button, { variant: joined ? 'secondary' : 'success', disabled: joined, loading: loading, size: "md", fullWidth: true, onClick: onJoin, children: joined ? 'Joined' : 'Join Group DM' })] }));
}
export function InviteFriend({ user, username, added, own, loading, onAction, className }) {
    return (_jsxs(InviteBox, { title: own ? 'You sent a friend link' : "You've got a friend link", strong: true, className: className, children: [_jsxs("div", { className: "flex max-w-full flex-1 items-center gap-4", children: [_jsx(InviteTarget, { onClick: added ? onAction : undefined, label: username, children: _jsx("img", { className: "size-14 shrink-0 rounded-full object-cover", src: user.avatar, alt: "" }) }), _jsx(InviteText, { title: _jsx(InviteTarget, { onClick: added ? onAction : undefined, children: username }), children: username })] }), _jsx(Button, { variant: added || own ? 'secondary' : 'success', disabled: own, loading: loading, size: "md", onClick: onAction, children: added ? 'Send a Message' : 'Add Friend' })] }));
}
const LOCATION_ICONS = { voice: 'voice-normal', stage: 'stage', external: 'location' };
export function InviteEvent({ title, description, time, startTime, endTime, recurrence, state = 'scheduled', image, user, interestedCount, serverName, serverIcon, location, locationType = 'voice', joined, interested, badge, connected, onOpen, onOpenServer, onOpenChannel, onAction, className }) {
    const open = joined ? onOpen : undefined;
    const openServer = joined ? onOpenServer : undefined;
    const openChannel = joined && locationType !== 'external' ? onOpenChannel : undefined;
    const channel = _jsxs(_Fragment, { children: [_jsx(Icon, { name: LOCATION_ICONS[locationType], size: 16, className: "shrink-0" }), _jsx("span", { className: cn('truncate', joined && locationType !== 'external' && 'hover:underline'), children: locationType === 'external' ? _jsx(MarkdownInline, { type: "event", children: location }) : location })] });
    return (_jsx(InviteBox, { strong: true, className: cn(joined && 'cursor-pointer dc-hover:bg-dc-background-mod-normal', className), children: _jsxs("div", { role: open && 'button', tabIndex: open && 0, "aria-label": open && title, className: "dc-focus-ring w-full min-w-0", onClick: (event) => {
                if (event.target instanceof Element && event.target.closest('a,button,[role="link"]'))
                    return;
                open?.();
            }, onKeyDown: (event) => {
                if (!open || event.target !== event.currentTarget || (event.key !== 'Enter' && event.key !== ' '))
                    return;
                event.preventDefault();
                open();
            }, children: [image && _jsx("div", { className: "-mx-[17px] -mt-[17px] mb-4 h-[164px] rounded-t-[8px] bg-cover bg-center", style: { backgroundImage: `url(${image})` } }), _jsxs("div", { className: "mb-3 flex flex-wrap items-center gap-1", children: [_jsx(EventCardStatus, { state: state, time: time, startTime: startTime, endTime: endTime, recurrence: recurrence }), user && _jsx(Tooltip, { label: `Created by ${user.name}`, children: _jsx("img", { className: "mr-2 ml-auto size-5 rounded-full object-cover", src: user.avatar, alt: user.name }) }), _jsx(Tooltip, { label: interestedCount === 1 ? '1 person is interested' : `${interestedCount} people are interested`, children: _jsxs("span", { className: cn('flex h-5 items-center rounded-[12px] bg-dc-background-base-lowest px-2 text-[14px]/[18px] text-dc-text', !user && 'ml-auto'), children: [_jsx(Icon, { name: "group", size: 12, className: "mr-1" }), interestedCount] }) })] }), _jsx("strong", { className: "block truncate text-[20px]/[24px] font-medium text-dc-text-strong select-text hover:underline", children: title }), description && _jsx(Markdown, { type: "event", className: "mt-2 line-clamp-4 max-h-[72px] text-[14px]/[18px] text-dc-text", children: description }), _jsxs("div", { className: "mt-3 flex flex-wrap items-center gap-4 overflow-hidden", children: [_jsxs("div", { className: "flex max-w-full min-w-0 flex-[1000_0_auto] items-center gap-4", children: [_jsx(InviteTarget, { label: serverName, onClick: openServer, children: _jsx(ServerIcon, { name: serverName, src: serverIcon, size: 50, className: "shrink-0 rounded-[15px]" }) }), _jsxs("div", { className: "min-w-0", children: [_jsxs("div", { className: "flex items-center gap-1", children: [badge && _jsx(ServerBadge, { type: badge }), _jsx("strong", { className: cn('block truncate text-[14px]/[18px] font-medium text-dc-text-strong', joined && 'hover:underline'), children: _jsx(InviteTarget, { onClick: openServer, children: serverName }) })] }), _jsx("span", { className: "mt-1 flex items-center gap-1 text-[12px]/[16px] text-dc-text", children: openChannel ? _jsx("button", { type: "button", className: "dc-focus-ring flex min-w-0 cursor-pointer items-center gap-1 hover:underline", onClick: openChannel, children: channel }) : channel })] })] }), eventButton({ state, joined, interested, connected, external: locationType === 'external', onAction: state === 'live' && locationType === 'external' ? open ?? onAction : onAction })] })] }) }));
}
function eventButton({ state, joined, interested, connected, external, onAction }) {
    if (!joined)
        return _jsx(Button, { variant: "success", size: "md", onClick: onAction, children: "Join" });
    if (state === 'live')
        return external ? _jsx(Button, { variant: "secondary", size: "md", onClick: onAction, children: "View Details" }) : _jsx(Button, { variant: "success", size: "md", onClick: onAction, children: connected ? 'Go To Channel' : 'Join' });
    if (state === 'over' || state === 'canceled')
        return _jsx(Button, { variant: "secondary", size: "md", disabled: true, children: "Event is over" });
    return _jsx(Button, { variant: interested ? 'success' : 'secondary', size: "md", icon: interested ? 'checkmark-large' : 'bell', onClick: onAction, children: "Interested" });
}
