'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { AvatarPile } from '../avatar-pile/index.js';
import { Badge } from '../badge/index.js';
import { ChannelIcon } from '../channel-icon/index.js';
import { Icon } from '../icon/index.js';
import { MarkdownInline } from '../markdown/index.js';
import { NumberBadge, shorten } from '../number-badge/index.js';
import { Tooltip } from '../tooltip/index.js';
import { ChannelListUserLimit } from './channel-list-voice.js';
export { ChannelListNotice } from './channel-list-notice.js';
export { ChannelListAudience, ChannelListUserLimit, ChannelListVoiceUser } from './channel-list-voice.js';
export function ChannelList({ serverName, banner, badge, editable, open, onNameClick, onInvite, className, children, ...props }) {
    return (_jsxs("nav", { className: cn('relative w-60 shrink-0 overflow-hidden rounded-tl-[12px] border-t border-l border-dc-border-subtle bg-dc-background-base-lowest font-dc text-[16px]/[20px]', className), ...props, children: [_jsxs("div", { className: "group/top", children: [banner && _jsx(ChannelListBanner, { src: banner }), serverName && (_jsxs("header", { className: cn('relative flex h-[49px] items-center gap-1 border-b border-dc-border-subtle px-2 font-semibold text-dc-text-strong', banner && 'mb-[84px] border-b-0 text-white drop-shadow-[0_1px_3px_#00000099]'), children: [_jsxs("button", { type: "button", "aria-label": `${serverName}, server actions`, "aria-expanded": open, className: "flex h-8 min-w-0 cursor-pointer items-center gap-0.5 rounded-[8px] px-2 dc-focus-ring hover:bg-dc-background-mod-subtle", onClick: onNameClick, children: [badge && _jsx("span", { className: "mr-1.5 flex shrink-0 [--dc-server-badge-size:18px] [--dc-server-badge-sign:13px]", children: badge }), _jsx("span", { className: "truncate", children: serverName }), _jsx(Icon, { name: open ? 'chevron-small-up' : 'chevron-small-down', size: 16, className: "shrink-0" })] }), editable && (_jsx(ChannelAction, { icon: "group-plus", label: "Invite to Server", side: "bottom", size: 20, onClick: onInvite, className: cn('ml-auto flex size-8 shrink-0 items-center justify-center rounded-[8px] text-dc-text-strong hover:bg-dc-background-mod-subtle hover:text-dc-text-strong active:text-dc-text-strong', banner && 'text-white hover:text-white active:text-white') }))] }))] }), children] }));
}
function ChannelListBanner({ src }) {
    return (_jsxs("span", { className: "absolute inset-x-0 top-0 h-[130px] overflow-hidden bg-dc-interactive-background-active shadow-dc-low", children: [_jsx("img", { className: "size-full object-cover", src: src, alt: "" }), _jsx("span", { className: "absolute inset-x-px top-0 h-[49px] opacity-50 backdrop-blur-[2px]" }), _jsx("span", { className: "absolute -inset-x-15 -top-[45px] h-[98px] rounded-[50%] bg-black/52 mix-blend-multiply blur-[10px]" }), _jsx("span", { className: "absolute top-0 right-0 left-px h-[49px] border-b border-dc-border-subtle opacity-0 backdrop-blur-[30px] group-hover/top:opacity-100 group-hover/top:transition-opacity group-hover/top:duration-150 group-hover/top:ease-in-out" })] }));
}
const TOOLTIP_DELAY_MS = 500;
const COLLAPSED_CLASS = '[&>:not([data-discord-keep],:has([data-discord-keep]))]:hidden';
export function ChannelListCategory({ name, editable, muted, defaultCollapsed = false, voiceUsers, hovered, onToggle, onCreate, children }) {
    const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
    const list = useRef(null);
    // People stay with a channel that stays. CSS cannot tell which channel is theirs.
    useLayoutEffect(() => {
        let isKept = false;
        for (const row of list.current?.children ?? []) {
            if (row.matches('[data-discord-voice-user]') || row.querySelector('[data-discord-voice-user]'))
                row.toggleAttribute('data-discord-keep', isKept);
            else
                isKept = row.matches('[data-discord-keep]') || row.querySelector('[data-discord-keep]') !== null;
        }
    });
    function toggle() {
        setIsCollapsed(!isCollapsed);
        onToggle?.(!isCollapsed);
    }
    return (_jsxs("section", { className: "pt-4", children: [_jsxs("h2", { className: "group/category relative flex h-6 items-center gap-1 pr-3 pl-4 text-[14px]/[18px] font-medium text-dc-channels after:pointer-events-none after:absolute after:inset-x-1 after:inset-y-0 after:rounded-[4px] after:outline-dc-focus-ring has-[[aria-expanded]:focus-visible]:after:outline-4", "data-discord-hovered": hovered || undefined, children: [_jsxs("button", { type: "button", "aria-expanded": !isCollapsed, className: cn('flex min-w-0 flex-1 cursor-pointer items-center gap-1 outline-none group-dc-hover/category:text-dc-interactive-text-hover', muted && 'text-dc-text-muted opacity-50'), onClick: toggle, children: [_jsx(Tooltip, { label: name, delay: TOOLTIP_DELAY_MS, whenTruncated: true, children: _jsx("span", { className: "truncate", children: name }) }), _jsx(Icon, { name: "chevron-small-down", size: 12, className: cn('shrink-0 transition-transform duration-100 ease-linear', isCollapsed && '-rotate-90') })] }), editable && _jsx(ChannelAction, { icon: "plus-medium", label: "Create Channel", className: "ml-auto flex size-6 items-center justify-center text-dc-channels", onClick: onCreate })] }), _jsx("div", { ref: list, className: cn(isCollapsed && COLLAPSED_CLASS), children: children }), isCollapsed && voiceUsers && voiceUsers.length > 0 && _jsx(AvatarPile, { className: "h-[34px] pl-4", users: voiceUsers, max: 8, showVoiceIcon: true })] }));
}
function ChannelAction({ icon, label, side, size = 16, className, onClick }) {
    return (_jsx(Tooltip, { label: label, side: side, children: _jsx("button", { type: "button", "aria-label": label, className: cn('dc-focus-ring cursor-pointer rounded-[4px] text-dc-interactive-text hover:text-dc-interactive-text-hover active:text-dc-interactive-text-active', className), onClick: onClick, children: _jsx(Icon, { name: icon, size: size }) }) }));
}
const ACTION_SELECTED_CLASS = 'text-dc-icon-strong hover:text-dc-icon-strong';
const ROW_CLASS = 'group/channel flex cursor-pointer flex-col rounded-[8px] px-2 py-1 text-dc-channels -outline-offset-1 outline-dc-focus-ring focus-visible:outline-4 in-[a:focus-visible]:outline-4 dc-hover:bg-dc-interactive-background-hover active:bg-dc-interactive-background-active';
const ROW_SELECTED_CLASS = 'bg-dc-interactive-background-selected dc-hover:bg-dc-interactive-background-selected active:bg-dc-interactive-background-selected';
/** Names that stand out are a step bolder in light, but not on a sharp screen. */
const NAME_STRONG_CLASS = '[@media(-webkit-max-device-pixel-ratio:1.5)]:dc-light:font-semibold';
const NAME_CLASS = 'min-w-0 flex-1 truncate text-[16px]/[24px] font-medium group-dc-hover/channel:text-dc-interactive-text-hover';
/** The row holds buttons, so it cannot be one itself. Without a callback it stays free for a link around it. */
function toRowButton(onClick) {
    if (!onClick)
        return {};
    return {
        role: 'button',
        tabIndex: 0,
        onClick,
        onKeyDown(event) {
            if (event.target !== event.currentTarget || (event.key !== 'Enter' && event.key !== ' '))
                return;
            event.preventDefault();
            onClick();
        },
    };
}
const CHANNEL_LABELS = {
    text: 'Text',
    voice: 'Voice',
    stage: 'Stage',
    forum: 'Forum',
    media: 'Media Channel',
    announcements: 'Announcements',
    rules: 'Rules',
    app: 'App',
    store: 'Store',
    linked: 'Text (Linked to Game)',
};
function channelLabel({ name, type = 'text', unread, mentionCount = 0, duration, ageRestricted, spoiler, private: isPrivate, userCount = 0, userLimit }) {
    const kind = type === 'linked' || type === 'rules' ? 'text' : type === 'announcements' ? 'announcement' : type;
    const title = `${name} (${kind}${type === 'thread' ? '' : ' channel'})`;
    const mentions = mentionCount > 0 ? `${mentionCount} ${mentionCount === 1 ? 'mention' : 'mentions'}` : undefined;
    const capacity = userCount > 0 && userLimit && userLimit > 0 ? `${userCount} of ${userLimit} users` : undefined;
    const parts = type === 'voice'
        ? [title, mentions, unread && 'unread', capacity, duration && `call duration ${duration}`]
        : [type !== 'stage' && type !== 'store' && (mentions ?? (unread && 'unread')), title];
    return [...parts, ageRestricted && 'age-restricted', spoiler && 'spoiler', isPrivate && 'Private Channel (locked)'].filter(Boolean).join(', ');
}
/** The tooltip of the icon. Its order is not the order of the drawings: a locked channel says so even when the icon has a warning sign. */
function describeChannel({ type = 'text', private: isPrivate, spoiler, ageRestricted, locked }) {
    const label = CHANNEL_LABELS[type];
    if (type === 'rules' || type === 'store' || type === 'linked')
        return label;
    if (locked && (type === 'voice' || type === 'stage'))
        return `${label} (Locked)`;
    if (ageRestricted && type !== 'stage')
        return `${label} (Age-Restricted)`;
    if (spoiler && type !== 'stage')
        return `${label} (Spoiler)`;
    return isPrivate ? `${label} (Limited)` : label;
}
export function ChannelListItem(props) {
    const { name, type = 'text', private: isPrivate, spoiler, locked, ageRestricted, selected, connected, unread, onlyMentions, mentionCount = 0, muted, duration, live, subtext, userCount = 0, userLimit, videoLimit, newCount = 0, badge, editable, hovered, onClick, onAction } = props;
    const isVoice = type === 'voice' || type === 'stage';
    const isStrong = selected || connected;
    const isLocked = locked && isVoice;
    const isDimmed = muted && !isStrong && !isLocked;
    const isMarked = (unread || mentionCount > 0) && !muted && (!isVoice || connected);
    const isLoud = isMarked && (!onlyMentions || mentionCount > 0);
    const isKept = selected || connected || mentionCount > 0 || (isMarked && !isVoice);
    const limit = isLocked || selected ? undefined : userLimit;
    const posts = muted ? 0 : newCount;
    const isIdle = mentionCount === 0 && limit === undefined && posts === 0 && !badge && !duration;
    const status = subtext && (type === 'voice' ? _jsx(MarkdownInline, { type: "voice-status", children: subtext }) : subtext);
    const canSetStatus = connected && type === 'voice' && editable && !isLocked;
    return (_jsxs("div", { className: "relative mx-2 py-px", "data-discord-keep": isKept ? '' : undefined, children: [isMarked && _jsx("span", { className: cn('absolute top-1/2 -left-[7px] h-2 w-1 -translate-y-1/2 rounded-r-[4px]', isLoud ? 'bg-dc-interactive-text-active' : 'bg-dc-channels') }), _jsxs("div", { "aria-label": channelLabel(props), "aria-current": selected ? 'page' : undefined, className: cn(ROW_CLASS, selected && ROW_SELECTED_CLASS, isLocked && 'cursor-not-allowed'), "data-discord-hovered": hovered || undefined, ...toRowButton(onClick), children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Tooltip, { label: describeChannel(props), delay: TOOLTIP_DELAY_MS, children: _jsx(ChannelIcon, { type: type, private: isPrivate, ageRestricted: ageRestricted, spoiler: spoiler, locked: locked, className: cn(isLoud && 'text-dc-icon-subtle', isStrong && 'text-dc-icon-strong', isDimmed && 'text-dc-icon-muted opacity-50', type === 'voice' && (live || duration) && 'text-dc-text-feedback-positive', type === 'stage' && live && 'text-dc-green-360') }) }), _jsx(Tooltip, { label: name, delay: TOOLTIP_DELAY_MS, whenTruncated: true, children: _jsx("span", { className: cn(NAME_CLASS, isLoud && 'text-dc-interactive-text-active group-dc-hover/channel:text-dc-interactive-text-active', isStrong && 'text-dc-text-strong group-dc-hover/channel:text-dc-text-strong', isDimmed && 'text-dc-text-muted opacity-50', type === 'voice' && live && 'text-dc-text-feedback-positive group-dc-hover/channel:text-dc-text-feedback-positive'), children: name }) }), editable && !isLocked && (_jsx(ChannelListItemActions, { type: type, className: cn(isStrong && isIdle ? 'flex' : 'hidden'), actionClassName: isStrong && ACTION_SELECTED_CLASS, onAction: onAction })), !isIdle && (_jsx("span", { className: cn('ml-3 flex shrink-0 items-center', editable && !isLocked && 'group-dc-hover/channel:hidden'), children: _jsx(ChannelListItemInfo, { mentionCount: mentionCount, userCount: userCount, userLimit: limit, videoLimit: videoLimit, newCount: posts, badge: badge, duration: duration, onlyMentions: onlyMentions }) }))] }), canSetStatus ? (_jsxs("button", { type: "button", className: cn(SUBTEXT_CLASS, 'dc-focus-ring flex cursor-pointer items-center gap-1 rounded-[4px] text-left hover:text-dc-interactive-text-hover'), onClick: stopAnd(() => onAction?.('status')), children: [_jsx("span", { className: "truncate", children: status ?? 'Set a channel status' }), !status && _jsx(Icon, { name: "pencil", size: 12, className: "shrink-0" })] })) : status && _jsx("div", { className: cn(SUBTEXT_CLASS, type === 'stage' && 'text-dc-text-muted', connected && 'hover:text-dc-interactive-text-hover'), children: status })] })] }));
}
const SUBTEXT_CLASS = 'ml-7 truncate text-[12px]/[16px] font-medium text-dc-channels';
/** A button on the row must not open the channel too, neither by the row's own click nor by a link around it. */
const stopAnd = (run) => (event) => {
    event.preventDefault();
    event.stopPropagation();
    run();
};
function ChannelListItemActions({ type, className, actionClassName, onAction }) {
    return (_jsxs("span", { className: cn('ml-1 shrink-0 gap-2 group-dc-hover/channel:flex', className), children: [(type === 'voice' || type === 'stage' || type === 'app') && _jsx(ChannelAction, { icon: "chat", label: "Open Chat", className: actionClassName, onClick: stopAnd(() => onAction?.('chat')) }), _jsx(ChannelAction, { icon: "user-plus", label: type === 'voice' ? 'Invite to Voice' : 'Invite to Channel', className: actionClassName, onClick: stopAnd(() => onAction?.('invite')) }), _jsx(ChannelAction, { icon: "settings", label: "Edit Channel", className: actionClassName, onClick: stopAnd(() => onAction?.('edit')) })] }));
}
function ChannelListItemInfo({ mentionCount, userCount, userLimit, videoLimit, newCount, badge, duration, onlyMentions }) {
    if (mentionCount > 0)
        return _jsx(NumberBadge, { count: mentionCount });
    if (badge === 'New')
        return _jsx(Badge, { variant: "primary", children: "New" });
    if (newCount > 0)
        return _jsx("span", { className: cn('text-[12px]/[16px] font-semibold', onlyMentions ? 'text-dc-text-muted' : 'text-dc-text-brand uppercase'), children: onlyMentions ? shorten(newCount).toLowerCase() : `${shorten(newCount)} New` });
    if (userLimit !== undefined)
        return _jsx(ChannelListUserLimit, { count: userCount, limit: userLimit, video: videoLimit });
    if (badge === 'Live')
        return _jsx(Badge, { variant: "notification", children: "Live" });
    return _jsx("span", { className: "text-[12px]/[16px] font-normal text-dc-text-feedback-positive tabular-nums", children: duration });
}
/** A page of the server above its channels. Children go to the right, such as a Badge. */
export function ChannelListLink({ icon, label, selected, unread, count = 0, hovered, children, className, ...props }) {
    return (_jsxs("div", { className: "relative mx-2 py-px", children: [unread && _jsx("span", { className: "absolute top-1/2 -left-[7px] h-2 w-1 -translate-y-1/2 rounded-r-[4px] bg-dc-interactive-text-active" }), _jsxs("button", { type: "button", "data-discord-hovered": hovered || undefined, className: cn('dc-focus-ring', ROW_CLASS, 'w-full flex-row items-center gap-2 text-left', selected && ROW_SELECTED_CLASS, className), ...props, children: [_jsx(Icon, { name: icon, size: 20, className: cn('shrink-0 text-dc-channel-icon', selected && 'text-dc-icon-strong') }), _jsx("span", { className: cn(NAME_CLASS, selected && NAME_STRONG_CLASS, selected && 'text-dc-interactive-text-active'), children: label }), children, count > 0 && _jsx(NumberBadge, { count: count, className: "bg-dc-badge-secondary-background text-dc-badge-secondary-text" })] })] }));
}
export function ChannelListSeparator() {
    return _jsx("hr", { className: "mx-4 mt-[11px] mb-3 border-t border-dc-border-subtle" });
}
/** The threads under a channel, joined by a line. Children are ChannelListThreads. */
export function ChannelListThreads({ children }) {
    return (_jsxs("div", { className: "relative", children: [_jsx("span", { className: "absolute top-0 bottom-6 left-6 w-0.5 rounded-[2px] bg-dc-spine" }), children] }));
}
export function ChannelListThread({ name, selected, unread, mentionCount = 0, muted, hovered, onClick }) {
    const isLoud = (unread || mentionCount > 0) && !muted;
    return (_jsxs("div", { className: "group/thread relative mr-2 ml-9 py-px", "data-discord-keep": selected || isLoud ? '' : undefined, children: [_jsx(ChannelListThreadLine, { className: "top-0" }), _jsx(ChannelListThreadLine, { className: "top-1.5 [transform:rotateX(180deg)_translateY(-9px)] group-last/thread:hidden" }), isLoud && !selected && _jsx("span", { className: "absolute top-1/2 -left-[35px] h-2 w-1 -translate-y-1/2 rounded-r-[4px] bg-dc-interactive-text-active" }), _jsxs("div", { "aria-label": channelLabel({ name, type: 'thread', unread, mentionCount }), "aria-current": selected ? 'page' : undefined, className: cn(ROW_CLASS, 'flex-row items-center gap-2', selected && ROW_SELECTED_CLASS), "data-discord-hovered": hovered || undefined, ...toRowButton(onClick), children: [_jsx("span", { className: cn(NAME_CLASS, 'text-[14px]/[24px]', (selected || isLoud) && NAME_STRONG_CLASS, (selected || isLoud) && 'text-dc-interactive-text-active', muted && !selected && 'text-dc-text-muted opacity-50'), children: name }), mentionCount > 0 && _jsx(NumberBadge, { count: mentionCount })] })] }));
}
function ChannelListThreadLine({ className }) {
    return (_jsx("svg", { className: cn('absolute -left-3 fill-dc-spine', className), width: "10", height: "19", viewBox: "0 0 10 19", "aria-hidden": true, children: _jsx("path", { d: "M0 13H2c0 1.6569 1.3432 3 3 3v2c-2.7614 0-5-2.2386-5-7ZM0 2H2V13H0V2ZM2 2H0C0 1.4477.4477 1 1 1c.5523 0 1 .4477 1 1ZM6 18V16H9v2H6Zm3 0V16s1 0 1 1-1 1-.989 1.004ZM6 16v2H5V16H6Z" }) }));
}
const SKELETON_GROUPS = [
    { id: 'first', widths: [100, 74, 100, 70, 112, 175] },
    { id: 'second', widths: [100, 74, 100, 70, 112, 56] },
];
export function ChannelListSkeleton({ banner }) {
    return (_jsx("div", { "aria-hidden": true, className: cn('animate-[dc-channels-loading_5s_ease-in-out_infinite_alternate] overflow-hidden px-2 py-4', banner && 'pt-5'), children: SKELETON_GROUPS.map(({ id, widths }) => (_jsxs("div", { className: "not-first:mt-[35px]", children: [_jsx("div", { className: "mb-[18px] h-4 w-[77px] rounded-[4px] bg-dc-background-mod-strong" }), widths.map((width, index) => (_jsxs("div", { className: "mb-[18px] flex items-center", children: [_jsx("span", { className: "mx-2 size-4 rounded-[16px] bg-dc-background-mod-strong" }), _jsx("span", { className: "h-4 rounded-[8px] bg-dc-background-mod-strong", style: { width } })] }, index)))] }, id))) }));
}
