'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useId, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { AppTag } from '../app-tag/index.js';
import { Avatar, useAvatarColor } from '../avatar/index.js';
import { BadgeList } from '../badge-list/index.js';
import { DisplayName } from '../display-name/index.js';
import { Emoji } from '../emoji/index.js';
import { Icon } from '../icon/index.js';
import { Popout } from '../popout/index.js';
import { ServerTag } from '../server-tag/index.js';
import { Tooltip } from '../tooltip/index.js';
const LAYOUTS = {
    popout: { bannerHeight: 105, size: 80, ring: 6, top: 61, left: 16, themedOffset: 2, bubble: 105, header: 'min-h-[140px] data-themed:min-h-[138px]' },
    modal: { bannerHeight: 140, size: 120, ring: 8, top: 80, left: 32, themedOffset: 0, bubble: 172, header: 'min-h-[220px]' },
    sidebar: { bannerHeight: 105, size: 80, ring: 6, top: 57, left: 16, themedOffset: 2, bubble: 109, header: 'mb-2 min-h-[144px]' },
};
export function UserProfileEffect({ image, className }) {
    return (_jsx("div", { "aria-hidden": true, className: cn('pointer-events-none absolute inset-0 z-2 overflow-hidden transition-opacity duration-600 ease-in-out group-hover/profile:opacity-35', className), children: _jsx("img", { className: "absolute top-0 left-0 w-full", src: image, alt: "" }) }));
}
const BUBBLE = 'absolute inset-x-0 top-0 rounded-[16px] border border-(--dc-profile-bubble-border,var(--dc-border-muted)) bg-dc-background-surface-highest shadow-dc-low';
const BUBBLE_DOT = "before:absolute before:-top-[9px] before:left-[9px] before:size-5 before:rounded-full before:border before:border-inherit before:bg-inherit before:shadow-dc-low before:content-[''] after:absolute after:-top-4 after:-left-1 after:size-2.5 after:rounded-full after:border after:border-inherit after:bg-inherit after:shadow-dc-low after:content-['']";
const STATUS_ACTION = 'dc-focus-ring flex cursor-pointer items-center rounded-[6px] p-1 text-dc-interactive-text hover:bg-dc-background-mod-normal hover:text-dc-interactive-text-hover active:bg-dc-background-mod-strong active:text-dc-interactive-text-active group-data-themed/profile:text-dc-icon-strong motion-safe:*:transition-transform motion-safe:*:duration-400 motion-safe:*:ease-[cubic-bezier(.16,1,.3,1)] motion-safe:hover:*:scale-110 active:*:scale-100';
const STATUS_CLAMP = {
    closed: 'max-h-[37.25px] motion-safe:[transition:max-height_150ms_linear,-webkit-line-clamp_0s_150ms_allow-discrete]',
    open: 'line-clamp-[8] max-h-[min(var(--dc-status-height),145.25px)] in-data-discord-modal:max-h-(--dc-status-height) in-data-discord-modal:line-clamp-[99] motion-safe:[transition:max-height_150ms_linear_300ms,-webkit-line-clamp_0s_300ms_allow-discrete]',
};
export function UserProfileStatusBubble({ text, emoji, editable, interactive = true, onReact, onReply, onEdit, onClear, className, 'aria-label': label = editable ? 'Your custom status' : undefined, ...props }) {
    const measure = useRef(null);
    const contentId = useId();
    const [fullHeight, setFullHeight] = useState();
    const [isOpen, setIsOpen] = useState(false);
    const expandable = fullHeight !== undefined;
    useLayoutEffect(() => {
        const element = measure.current;
        if (element)
            setFullHeight(element.scrollHeight > element.clientHeight ? element.scrollHeight : undefined);
    }, [text, emoji]);
    if (!text && !emoji && !editable)
        return null;
    const isPrompt = !text && !emoji;
    const height = { '--dc-status-height': `${fullHeight}px` };
    const Bubble = isPrompt ? 'button' : 'span';
    const content = isPrompt ? (_jsxs("span", { className: "flex items-center gap-1 text-dc-text-muted group-hover/bubble:text-dc-text", children: [_jsx(Icon, { name: "circle-plus", size: 16 }), "Add Status"] })) : (_jsxs(_Fragment, { children: [emoji && _jsx(Emoji, { value: emoji, className: text ? 'mr-1 inline size-4 align-[-3px]' : 'size-8' }), text] }));
    return (_jsxs("div", { role: isPrompt ? undefined : 'group', "aria-label": isPrompt ? undefined : label, className: cn('group/bubble relative w-fit max-w-[181px] min-w-[42px] font-dc text-[14px]/[18px] text-dc-text', className), ...props, children: [_jsx("span", { "aria-hidden": true, className: "invisible block border px-3 py-2 wrap-break-word", children: _jsx("span", { ref: measure, className: "line-clamp-2", children: content }) }), _jsxs("div", { className: cn(BUBBLE, BUBBLE_DOT), onMouseEnter: () => setIsOpen(true), onMouseLeave: () => setIsOpen(false), children: [_jsx(Bubble, { ...(isPrompt && { type: 'button', onClick: onEdit }), className: cn('relative z-1 mx-auto block w-fit rounded-[16px] bg-dc-background-surface-highest px-3 py-2 text-left wrap-break-word', isPrompt ? 'dc-focus-ring cursor-pointer' : 'cursor-text select-text', editable && 'hover:bg-[color-mix(in_srgb,var(--dc-background-surface-highest),currentColor_4%)]'), children: _jsx("span", { id: contentId, style: expandable ? height : undefined, className: cn('line-clamp-2', expandable && STATUS_CLAMP[isOpen ? 'open' : 'closed']), children: content }) }), expandable && (_jsx("button", { type: "button", "aria-label": isOpen ? 'Collapse custom status' : 'Expand custom status', "aria-controls": contentId, "aria-expanded": isOpen, onClick: () => setIsOpen(!isOpen), className: "dc-focus-ring absolute end-2 -bottom-3 z-2 flex size-6 items-center justify-center rounded-full bg-dc-background-surface-highest text-dc-text not-focus:sr-only", children: _jsx(Icon, { name: "chevron-small-down", size: 16, className: cn(isOpen && 'rotate-180') }) })), !isPrompt && interactive && (_jsxs("span", { className: cn('pointer-events-none absolute z-2 inline-flex gap-0.5 rounded-full border border-dc-user-profile-toolbar-border bg-dc-user-profile-toolbar-background p-0.5 opacity-0 shadow-dc-low transition-opacity duration-150 group-hover/bubble:pointer-events-auto group-hover/bubble:opacity-100 focus-within:pointer-events-auto focus-within:opacity-100 group-data-themed/profile:backdrop-blur-[36px] group-data-themed/profile:group-data-[discord-theme=light]/profile:backdrop-blur-[24px]', editable ? '-top-5 end-[min(8px,calc(50%-60px))]' : '-top-4 end-[min(8px,calc(50%-29px))]', expandable && (editable ? 'motion-safe:group-hover/bubble:delay-300' : 'motion-safe:group-hover/bubble:delay-450')), children: [_jsx(Tooltip, { label: editable ? 'Edit' : 'Send Reaction', children: _jsx("button", { type: "button", className: cn(STATUS_ACTION, 'rounded-l-full pl-1.5'), "aria-haspopup": "dialog", "aria-label": editable ? 'Edit custom status' : 'React to status', onClick: editable ? onEdit : onReact, children: _jsx(Icon, { name: editable ? 'pencil' : 'reaction', size: 16 }) }) }), _jsx(Tooltip, { label: editable ? 'Clear' : 'Reply', children: _jsx("button", { type: "button", className: cn(STATUS_ACTION, 'rounded-r-full pr-1.5'), "aria-haspopup": editable ? undefined : 'dialog', "aria-label": editable ? 'Clear custom status' : 'Reply to status', onClick: editable ? onClear : onReply, children: _jsx(Icon, { name: editable ? 'trash' : 'arrow-angle-left-up', size: 16 }) }) })] }))] })] }));
}
export function UserProfileActionButton({ icon, label, menu, className, ...props }) {
    const button = (_jsx(Tooltip, { label: label, children: _jsx("button", { type: "button", "aria-label": label, className: cn('dc-focus-ring flex size-8 cursor-pointer items-center justify-center rounded-full border border-dc-opacity-white-8 bg-dc-control-overlay-secondary-background text-white transition-[background-color] duration-50 ease-in hover:bg-dc-control-overlay-secondary-background-active hover:duration-150 hover:ease-out disabled:opacity-50', className), ...props, children: _jsx(Icon, { name: icon, size: 16 }) }) }));
    return menu ? _jsx(Popout, { content: menu, children: button }) : button;
}
const BANNER_COLOR = '#111214';
export function UserProfileHeader({ type, user, status, banner, bannerColor, themed, bubble, actions, onAvatarClick, className }) {
    const { bannerHeight, size, ring, top, left, themedOffset, bubble: bubbleLeft, header } = LAYOUTS[type];
    const { color, isPending } = useAvatarColor(user.avatar, !banner && !bannerColor);
    const offset = themed ? themedOffset : 0;
    const center = `${left - offset + size / 2}px ${top - offset + size / 2}px`;
    const cutout = {
        height: bannerHeight,
        background: banner ? `center / cover url("${banner}")` : (bannerColor ?? color ?? BANNER_COLOR),
        mask: `radial-gradient(circle at ${center}, transparent ${size / 2 + ring - 0.5}px, #000 ${size / 2 + ring}px)`,
    };
    return (_jsxs("header", { "data-themed": themed || undefined, className: cn('relative shrink-0', header, className), children: [_jsx("div", { "data-discord-pending": isPending || undefined, className: cn("relative before:absolute before:inset-x-0 before:bottom-0 before:border-b before:border-dc-border-muted before:content-['']", type === 'modal' && 'overflow-hidden rounded-t-[16px]'), style: cutout }), actions && _jsx("div", { className: cn('absolute top-2 right-3 z-3 flex gap-2', type === 'sidebar' && 'right-2', type === 'popout' && themed && 'top-1.5 right-2.5'), children: actions }), _jsx("button", { type: "button", "aria-label": type === 'modal' ? 'View Profile Picture' : 'View Full Profile', className: "dc-focus-ring group/avatar absolute cursor-pointer rounded-full", style: { top: top - offset, left: left - offset }, onClick: onAvatarClick, children: _jsx(Avatar, { src: user.avatar, decoration: user.decoration, size: size, status: status, showStatusTooltip: true, className: "[&>img]:transition-[filter] [&>img]:duration-50 group-hover/avatar:[&>img]:brightness-60 group-hover/avatar:[&>img]:duration-150" }) }), bubble && _jsx("div", { "data-discord-modal": type === 'modal' || undefined, className: cn('relative z-2 -mt-[7px] -mb-[3px]', type === 'modal' && '-mt-2 -mb-0.5'), style: { marginLeft: bubbleLeft }, children: bubble })] }));
}
/** Of a person. All badges of an app are drawn. */
const MAX_BADGES = 6;
const ADD_NOTE = 'Add Note (only visible to you)';
const NAME_LINK = 'dc-focus-ring cursor-pointer rounded-[4px] hover:underline';
export function UserProfileNames({ user, username, usernameAvatar, pronouns, serverTag, badges, editable, notable, note, size = 'sm', onClick, onAction, className }) {
    const Name = onClick ? 'button' : 'span';
    const nameProps = onClick && { type: 'button', onClick };
    return (_jsxs("div", { className: cn('font-dc', className), children: [_jsxs("div", { className: cn('flex items-center gap-1 text-[20px]/[24px] font-semibold text-dc-text', size === 'lg' && 'text-[24px]/[32px]'), children: [_jsxs(Name, { ...nameProps, className: cn('line-clamp-3 min-w-0 text-left wrap-anywhere', onClick && NAME_LINK), children: [user.nameStyle ? _jsx(DisplayName, { ...user.nameStyle, animated: true, className: "*:line-clamp-3 *:whitespace-normal *:wrap-anywhere", children: user.name }) : user.name, user.app && _jsxs(_Fragment, { children: [" ", _jsx(AppTag, { verified: user.app === 'verified', size: "sm", className: "top-0 ml-0 align-baseline" })] })] }), notable && (_jsx(Tooltip, { label: note || ADD_NOTE, children: _jsx("button", { type: "button", "aria-label": note ? 'Edit Note (only visible to you)' : ADD_NOTE, onClick: () => onAction?.('note'), className: "dc-focus-ring flex size-6 shrink-0 cursor-pointer items-center justify-center self-start rounded-[4px] text-dc-icon-subtle opacity-0 group-hover/profile:opacity-100 hover:text-dc-icon-strong focus-visible:opacity-100", children: _jsx(Icon, { name: note ? 'paper' : 'paper-plus', size: 16 }) }) }))] }), _jsxs("div", { className: cn('flex flex-wrap items-center gap-x-[9.33px] gap-y-0.5 text-[14px]/[18px] text-dc-text-strong', (pronouns || user.app) && 'gap-x-1.5', user.app && 'mt-2', size === 'lg' && 'gap-y-1'), children: [_jsxs(Name, { ...nameProps, className: cn('flex h-6 items-center text-left', user.app && size === 'lg' && 'h-5.5', onClick && NAME_LINK), children: [usernameAvatar && _jsx("img", { className: "mt-px mr-1 size-4 shrink-0 rounded-full object-cover", src: usernameAvatar, alt: "" }), _jsx("span", { className: "min-w-0 break-all", children: username })] }), pronouns && _jsxs(_Fragment, { children: [_jsx("span", { className: "mx-px size-1 rounded-full bg-dc-text" }), _jsx(Tooltip, { label: "Pronouns", delay: 300, children: _jsx("span", { className: "mr-0.5 min-w-0 truncate", children: pronouns }) })] }), serverTag && _jsx(ServerTag, { size: "md", onClick: () => onAction?.('server-tag'), className: "group-data-themed/profile:group-data-[discord-theme=light]/profile:bg-dc-opacity-white-24 group-data-themed/profile:group-data-[discord-theme=light]/profile:hover:bg-dc-opacity-white-40", ...serverTag }), _jsx(BadgeList, { badges: user.app ? badges : badges.slice(0, MAX_BADGES), count: badges.length, framed: !user.app, editable: editable, onSelect: () => onAction?.('badge'), onEdit: () => onAction?.('edit-badges'), onViewAll: () => onAction?.('all-badges') })] })] }));
}
