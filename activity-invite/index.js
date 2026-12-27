'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
const TYPES = {
    playing: { icon: 'game-controller', word: 'Playing' },
    listening: { icon: 'music', word: 'Listening' },
    streaming: { icon: 'screen-stream', word: 'Streaming' },
};
const MOST_AVATARS = 6;
export function ActivityInvite({ header, title, iconUrl, colors, banner, bannerType = 'activity', animatedBanner, type = 'playing', users = [], elapsed, details, info, ended, actionLabel = ended ? 'Play' : 'Join', disabledReason, disabled, loading, moreActions = [], onAction, onOpen, className }) {
    const { icon, word } = TYPES[type];
    const video = useRef(null);
    function syncPlayback() {
        if (!video.current)
            return;
        if (getComputedStyle(video.current).visibility === 'hidden')
            video.current.pause();
        else
            void video.current.play().catch(() => { });
    }
    const isDisabled = disabled || Boolean(disabledReason);
    const Content = onOpen ? 'button' : 'div';
    const visible = users.length > MOST_AVATARS ? MOST_AVATARS - 1 : users.length;
    return (_jsxs("section", { className: cn('@container w-full max-w-[343px] overflow-hidden rounded-[12px] text-white', className), style: { background: `linear-gradient(45deg, ${colors.join(', ')})` }, children: [banner && (_jsxs(Content, { type: onOpen ? 'button' : undefined, onClick: onOpen, "aria-label": onOpen && title, className: cn('group/invite relative block w-full', bannerType === 'bot' ? 'aspect-17/6' : 'aspect-video', onOpen && 'dc-focus-ring cursor-pointer -outline-offset-4'), children: [animatedBanner && (bannerType === 'bot'
                        ? _jsx("img", { src: animatedBanner, alt: "", className: "invisible size-full object-cover transition-[visibility] duration-300 ease-in motion-safe:group-hover/invite:visible motion-safe:group-focus-within/invite:visible" })
                        : _jsx("video", { ref: video, loop: true, muted: true, playsInline: true, className: "invisible size-full object-cover transition-[visibility] duration-300 ease-in motion-safe:group-hover/invite:visible motion-safe:group-focus-within/invite:visible", children: _jsx("source", { src: animatedBanner, media: "(prefers-reduced-motion: no-preference)" }) })), _jsx("img", { className: cn('absolute inset-0 size-full object-cover', animatedBanner && 'transition-opacity duration-300 ease-in motion-safe:group-hover/invite:opacity-0 motion-safe:group-focus-within/invite:opacity-0'), src: banner, alt: "", onTransitionEnd: syncPlayback })] })), _jsxs("div", { className: "flex flex-col gap-3 p-3", children: [header && _jsx("span", { className: "text-[14px]/[18px] font-semibold text-white/70", children: header }), _jsxs(Content, { type: onOpen ? 'button' : undefined, onClick: onOpen, className: cn('flex min-w-0 gap-3 text-left', onOpen && 'group/activity dc-focus-ring cursor-pointer rounded-[4px]'), children: [iconUrl && _jsx("img", { className: "size-16 shrink-0 rounded-[12px] bg-black/64 object-cover shadow-[inset_0_0_0_1px_rgba(0,0,0,0.2)] [@container(max-width:270px)]:hidden", src: iconUrl, alt: "" }), _jsxs("span", { className: "flex min-w-0 flex-1 flex-col justify-center", children: [_jsx("strong", { className: "truncate text-[16px]/[20px] font-semibold group-hover/activity:underline", children: title }), _jsxs("span", { className: "mt-0.5 flex flex-col gap-1 text-[12px]/[16px] font-medium text-white/70", children: [info, !info && ended && _jsx("span", { children: isDisabled ? 'Game has ended.' : 'Game ended. Start a new one?' }), !info && !ended && details && (_jsxs("span", { className: "flex min-w-0 gap-3", children: [elapsed && _jsxs("span", { className: "flex shrink-0 items-center gap-1", children: [_jsx(Icon, { name: icon, size: 12 }), elapsed] }), _jsxs("span", { className: "flex min-w-0 items-center gap-1", children: [_jsx(Icon, { name: "paper", size: 12, className: "shrink-0" }), _jsx("span", { className: "truncate", children: details })] })] })), !info && !ended && users.length > 0 && (_jsxs("span", { className: "flex gap-1 font-normal", children: [_jsxs("span", { className: "flex -space-x-[3px]", children: [users.slice(0, visible).map((user) => (_jsx("span", { className: "not-last:mask-[radial-gradient(circle_at_21px_8px,transparent_9px,#000_9.5px)]", children: _jsx("img", { className: "block size-4 rounded-full object-cover", src: user.avatar, alt: user.name }) }, user.name))), users.length > visible && _jsxs("span", { className: "flex h-4 min-w-4 items-center justify-center rounded-[8px] bg-dc-background-base-lowest px-1 text-[10px]/none font-semibold text-dc-text", children: ["+", Math.min(99, users.length - visible)] })] }), `${users.length} ${word}`] }))] })] })] }), _jsxs("div", { className: "flex flex-row-reverse gap-2 [@container(max-width:300px)]:flex-col", children: [_jsxs("div", { className: "flex flex-[50%] flex-col items-center gap-1", children: [_jsx(Button, { variant: "overlay-primary", size: "md", className: "w-full", loading: loading, disabled: isDisabled, onClick: onAction, children: actionLabel }), disabledReason && _jsx("span", { className: "text-center text-[12px]/[16px] font-medium text-white/70", children: disabledReason })] }), moreActions.map(({ label, icon: actionIcon, ...action }) => (_jsx("div", { className: "flex-[50%]", children: _jsx(Button, { variant: "overlay-secondary", className: "w-full", icon: actionIcon, ...action, children: label }) }, label)))] })] })] }));
}
