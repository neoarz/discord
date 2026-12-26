'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Avatar } from '../avatar/index.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
import { ServerIcon } from '../server-icon/index.js';
import { Spinner } from '../spinner/index.js';
import streamStartedImage from '../assets/stream-started.js';
import unknownGameImage from '../assets/unknown-game.js';
export function ActivityCard({ user, status = 'online', title = user.name, subtext, image, multiple, onAvatarClick, children, className }) {
    return (_jsxs("article", { className: cn('overflow-hidden rounded-[16px] border border-dc-border-subtle bg-dc-background-base-low font-dc text-dc-text shadow-[0_1px_4px_0_#00000024]', className), children: [_jsxs("header", { className: "grid h-[68px] auto-cols-[24px] grid-flow-col grid-cols-[32px_minmax(20px,auto)] items-center gap-x-3 bg-dc-background-mod-muted p-4", children: [_jsx("button", { type: "button", "aria-label": user.name, className: "dc-focus-ring cursor-pointer rounded-full", onClick: onAvatarClick, children: _jsx(Avatar, { src: user.avatar, status: status }) }), _jsxs("span", { className: "min-w-0", children: [_jsx("span", { className: "block truncate text-[16px]/[20px] font-semibold", children: title }), subtext && _jsx("span", { className: "block truncate text-[14px]/[18px] text-dc-text-muted", children: subtext })] }), multiple ? _jsx("span", { className: "grid size-6 shrink-0 place-items-center rounded-full bg-dc-background-mod-normal text-dc-primary-300", children: _jsx(Icon, { name: "game-controller", size: 18 }) }) : image && _jsx("img", { className: "size-6 shrink-0 rounded-[4px] object-cover", src: image, alt: "" })] }), children] }));
}
function Section({ picture, title, subtext, time, end, onSelect, isActivity, children, className }) {
    const text = (_jsxs(_Fragment, { children: [_jsx("span", { className: "block truncate text-[14px]/[18px] font-semibold", children: title }), subtext && _jsx("span", { className: "block truncate text-[12px]/[16px] text-dc-text-muted", children: subtext }), time && _jsx("span", { className: "block truncate text-[12px]/[16px] text-dc-text-muted", children: time })] }));
    const textClass = 'flex min-w-0 flex-col justify-center self-stretch';
    return (_jsxs("section", { className: cn('border-b border-dc-border-subtle p-4 last:border-b-0', className), children: [_jsxs("div", { className: cn('grid grid-flow-col grid-cols-[32px_minmax(20px,auto)] gap-x-3', isActivity ? 'auto-cols-[minmax(0,max-content)] items-start' : 'auto-cols-max items-center'), children: [onSelect ? _jsx("button", { type: "button", tabIndex: -1, "aria-hidden": true, className: "cursor-pointer", onClick: () => onSelect('server'), children: picture }) : picture, onSelect ? _jsx("button", { type: "button", className: cn(textClass, 'dc-focus-ring cursor-pointer rounded-[4px] text-left'), onClick: () => onSelect('channel'), children: text }) : _jsx("span", { className: textClass, children: text }), end] }), children] }));
}
const PARTY_CUTOUT = 'radial-gradient(circle at 34px 12px, transparent 13.75px, #000 14.25px)';
const PARTY_LIMIT = 2;
function Party({ users }) {
    const shown = users.length > PARTY_LIMIT + 1 ? users.slice(0, PARTY_LIMIT) : users;
    const hiddenCount = users.length - shown.length;
    return (_jsxs("span", { className: "flex shrink-0", children: [shown.map(({ name, avatar }, index) => (_jsx("img", { className: cn('size-6 rounded-full object-cover', index > 0 && '-ml-0.5'), style: { mask: index < shown.length - 1 || hiddenCount > 0 ? PARTY_CUTOUT : undefined }, src: avatar, alt: name, title: name }, name))), hiddenCount > 0 && _jsxs("span", { className: "-ml-0.5 flex h-6 min-w-8 items-center justify-center rounded-[12px] bg-dc-background-base-lower px-1 text-[14px]/[16px] font-semibold", children: ["+", Math.min(hiddenCount, 99)] })] }));
}
const VOICE_CUTOUT = 'radial-gradient(circle at 26px 26px, transparent 9.75px, #000 10.25px)';
export function ActivityCardVoice({ serverName, serverIcon, channelName, users, onSelect, className }) {
    return (_jsx(Section, { picture: _jsxs("span", { className: "relative shrink-0", children: [_jsx(ServerIcon, { name: serverName, src: serverIcon, size: 30, className: "rounded-full bg-dc-background-surface-high text-white", style: { width: 32, height: 32, mask: VOICE_CUTOUT } }), _jsx("span", { className: "absolute -right-0.5 -bottom-0.5 flex size-4 items-center justify-center rounded-full bg-dc-primary-800 dc-light:bg-dc-primary-300", children: _jsx(Icon, { name: "voice-normal", size: 10 }) })] }), title: serverName, subtext: channelName, end: _jsx(Party, { users: users }), onSelect: (target) => onSelect?.(target), className: className }));
}
const SMALL_IMAGE_CUTOUT = 'radial-gradient(circle at 27.2px 27.2px, transparent 7.75px, #000 8.25px)';
export function ActivityCardGame({ title, subtext, time, image = unknownGameImage, smallImage, users = [], actionLabel, onAction, className }) {
    const isParty = !actionLabel && users.length > 0;
    return (_jsx(Section, { isActivity: !isParty, picture: _jsxs("span", { className: "relative size-8 shrink-0", children: [_jsx("img", { className: cn('size-8 object-cover', !isParty && 'rounded-[4px]'), style: { mask: smallImage && SMALL_IMAGE_CUTOUT }, src: image, alt: "" }), smallImage && _jsx("img", { className: "absolute -right-1 -bottom-1 size-4 rounded-full object-cover", src: smallImage, alt: "" })] }), title: title, subtext: subtext, time: time, end: actionLabel ? _jsxs(Button, { variant: "secondary", size: "sm", onClick: onAction, children: [_jsx(Icon, { name: "game-controller", size: 16, className: "mr-1 inline align-[-3px]" }), actionLabel] }) : isParty && _jsx(Party, { users: users }), className: className }));
}
export function ActivityCardStream({ user, subtext, image, loading, actionLabel = 'Watch Stream', disabled, onWatch, className }) {
    return (_jsx(Section, { picture: _jsx(Avatar, { src: user.avatar }), title: user.name, subtext: subtext, end: _jsx("span", { className: "rounded-full bg-dc-background-feedback-notification px-2 text-[12px]/[16px] font-semibold text-white uppercase", children: "Live" }), className: className, children: _jsxs("button", { type: "button", "aria-disabled": disabled, className: cn('dc-focus-ring group/preview relative mt-3 flex aspect-video w-full cursor-pointer items-center justify-center overflow-hidden rounded-[8px] bg-dc-background-mod-normal', disabled && 'cursor-not-allowed'), onClick: disabled ? undefined : onWatch, children: [loading ? _jsx(Spinner, {}) : image ? _jsx("img", { className: "size-full object-contain", src: image, alt: "" }) : (_jsxs("span", { className: "flex size-full flex-col gap-2 py-2 text-center text-[14px]/[18px]", children: [_jsx("img", { className: "mx-2 rounded-[8px]", src: streamStartedImage, alt: "" }), "Stream just started. Get in here!"] })), _jsx("span", { className: "absolute rounded-[24px] bg-black/60 px-4 py-[7px] text-[14px]/[18px] font-medium text-white opacity-0 transition-opacity duration-170 ease-[ease] group-hover/preview:opacity-100 group-focus-visible/preview:opacity-100", children: actionLabel })] }) }));
}
