'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Badge } from '../badge/index.js';
import { Button, buttonVariants } from '../button/index.js';
import { Icon } from '../icon/index.js';
import { Popout } from '../popout/index.js';
import { Tooltip } from '../tooltip/index.js';
import { CallTileFrame, tileAction } from './call-tile-frame.js';
import { CallTileHelpLink, CallTileMessage, CallTileName } from './call-tile-parts.js';
import streamEndedImage from '../assets/stream-ended.js';
import streamHiddenImage from '../assets/stream-hidden.js';
import streamPreviewImage from '../assets/stream-preview.js';
const REDUCED_QUALITY = "The stream you're viewing currently has reduced video or audio quality. This may be due to network conditions.";
export function CallTileStream({ user, image, quality, state, errorCode, onClose, reduced, selected, xbox, watching, muted, onToggleMute, onAddStream, size = 'md', ...props }) {
    const isWatched = watching && !state;
    const watch = !selected && _jsx(WatchButtons, { variant: state === 'hidden' ? 'secondary' : 'overlay-secondary', onAddStream: onAddStream });
    const messages = {
        ended: _jsx(StreamEnded, { onClose: onClose }),
        failed: _jsxs(CallTileMessage, { title: "Stream failed to start :(", errorCode: errorCode ?? 2001, action: selected ? undefined : 'Close Stream', onAction: onClose, children: ["Having issues with your stream? ", _jsx(CallTileHelpLink, { article: "360040816151", children: "Let us try to help." })] }),
        hidden: _jsx(CallTileMessage, { image: streamHiddenImage, title: _jsx("span", { className: "@max-[195px]:hidden", children: "This stream has been hidden." }), children: _jsx("span", { className: "flex pt-2 @max-[195px]:pt-0", children: watch }) }),
        console: !selected && _jsx(StreamOnConsole, {}),
    };
    return (_jsx(CallTileFrame, { "aria-label": `Call tile, stream, ${user.name}`, size: size, selectedIcon: selected ? 'screen' : undefined, title: props.idle ? _jsx(_Fragment, {}) : _jsxs(_Fragment, { children: [_jsx(Icon, { name: xbox ? 'xbox-neutral' : 'screen', size: 16, className: "shrink-0" }), _jsx(CallTileName, { user: user })] }), muted: muted, onToggleMute: isWatched ? onToggleMute : undefined, center: state ? messages[state] : !watching && _jsx("span", { className: "pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden", children: watch }), corner: (isWatched || reduced) && (_jsxs(_Fragment, { children: [reduced && !selected && _jsx(StreamWarning, { code: errorCode ?? 2002 }), isWatched && _jsx(CallTileLiveBadge, { reduced: reduced, quality: size === 'md' && !props.idle ? quality : undefined })] })), ...props, children: (!state || state === 'console') && (image
            ? _jsx("img", { src: image, alt: "", className: cn('size-full object-contain', !isWatched && 'opacity-15') })
            : _jsx("img", { src: streamPreviewImage, alt: "", className: "size-full object-cover @max-[340px]:hidden" })) }));
}
function StreamWarning({ code }) {
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const timer = useRef(undefined);
    useEffect(() => () => clearTimeout(timer.current), []);
    const message = code === 1001 ? "Hey, something went wrong and we couldn't stream the sound from your application."
        : code === 2006 ? 'Your network connection may be causing a decrease in video and audio quality. To improve voice audio, disable the stream.'
            : code === 2004 || code === 2005 ? 'Your stream currently has reduced video or audio quality. This may be due to network conditions.'
                : REDUCED_QUALITY;
    return (_jsx("span", { onMouseEnter: () => {
            clearTimeout(timer.current);
            setHovered(true);
        }, onMouseLeave: () => { timer.current = setTimeout(() => setHovered(false), 250); }, onFocus: () => setFocused(true), onBlur: (event) => { if (!event.currentTarget.contains(event.relatedTarget))
            setFocused(false); }, children: _jsx(Popout, { side: "bottom", align: "start", open: hovered || focused, content: _jsxs("div", { className: "box-content w-[200px] rounded-[8px] bg-dc-background-surface-high px-3 py-2 text-[16px]/[16px] text-dc-text shadow-[inset_0_0_0_1px_var(--dc-border-subtle),var(--dc-shadow-high)]", children: [message, _jsxs("div", { className: "mt-2 text-[14px]/[18px] font-semibold text-dc-text-muted", children: ["Error: ", _jsx(CallTileHelpLink, { article: "30952914470807", children: String(code) })] })] }), children: _jsx("span", { tabIndex: 0, role: "img", "aria-label": `${message} Error: ${code}`, className: "dc-focus-ring block rounded-full leading-none", children: _jsx(Icon, { name: "circle-error", size: 20, className: "text-dc-yellow-300" }) }) }) }));
}
function WatchButtons({ variant, onAddStream }) {
    return (_jsxs("span", { className: "flex items-center justify-center gap-2", children: [_jsxs("span", { className: cn(buttonVariants({ variant }), 'pointer-events-none @max-[195px]:h-8 @max-[195px]:min-w-15 @max-[195px]:px-[11px] @max-[195px]:text-[14px]/[18px]'), children: [_jsx("span", { className: "@max-[175px]:hidden", children: "Watch Stream" }), _jsx("span", { className: "@[175px]:hidden", children: "Watch" })] }), onAddStream && _jsx(Button, { variant: variant, icon: "eye-plus", label: "Start watching multiple streams", className: "pointer-events-auto @max-[195px]:size-8 @max-[195px]:[&_svg]:size-4", onClick: tileAction(onAddStream) })] }));
}
function StreamEnded({ onClose }) {
    return (_jsx("span", { className: "pointer-events-none absolute inset-0 flex flex-wrap items-center justify-center overflow-hidden rounded-[8px] bg-[radial-gradient(100%_100%_at_50%_100%,var(--dc-modal-background)_60%,transparent_100%),linear-gradient(270deg,var(--dc-expressive-gradient-purple-start),var(--dc-expressive-gradient-purple-end))] p-1 text-center", children: _jsxs("span", { className: "w-full", children: [_jsx("img", { src: streamEndedImage, alt: "", className: "hidden h-[134px] w-full object-contain @min-[550px]:mb-12 @min-[550px]:block @min-[1000px]:h-[185px]" }), _jsx("span", { className: "mb-6 block text-[16px]/[20px] font-medium text-dc-text-strong @min-[550px]:text-[20px]/[24px]", children: "This stream has ended." }), _jsx(Button, { variant: "secondary", className: "pointer-events-auto @max-[550px]:h-8 @max-[550px]:min-w-15 @max-[550px]:px-[11px] @max-[550px]:text-[14px]/[18px]", onClick: tileAction(onClose), children: "Close Stream" })] }) }));
}
function StreamOnConsole() {
    return (_jsxs("span", { className: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center", children: [_jsx("span", { className: "px-2 text-center text-[16px]/[20px] font-semibold text-dc-text-overlay-light @max-[195px]:text-[14px]/[18px]", children: "Unavailable while connected via console" }), _jsx(Tooltip, { label: "Streams are not viewable while connected via console", children: _jsx(Icon, { name: "screen-slash", size: 24, className: "pointer-events-auto text-dc-red-400 @max-[195px]:size-4" }) })] }));
}
const PILL_CLASS = 'flex h-4 items-center px-1.5 font-dc text-[12px]/[16px] font-semibold text-white uppercase';
export function CallTileLiveBadge({ quality, reduced, className }) {
    if (!quality)
        return _jsx(Badge, { variant: "notification", className: className, children: "Live" });
    const [resolution, fps] = quality.replace(/(\d+)\s+FPS/i, '$1FPS').split(/\s+(?=\d+FPS)/i);
    const premium = fps?.toUpperCase() !== '5FPS' && (/^(?:source|1080p|1440p|2160p|4K)$/i.test(resolution ?? '') || fps?.toUpperCase() === '60FPS');
    const label = reduced ? 'Experiencing reduced quality' : premium ? 'Nitro streaming quality' : 'Streaming quality';
    return (_jsxs("span", { className: cn('flex items-center', className), children: [_jsx(Tooltip, { label: label, side: "bottom", children: _jsxs("span", { className: cn(PILL_CLASS, 'gap-1 rounded-l-[16px] bg-dc-primary-500', reduced && 'text-dc-primary-300'), children: [premium && _jsx(Icon, { name: "nitro-wheel", size: 14, className: "text-white" }), _jsx("span", { children: resolution }), fps && _jsx("span", { children: fps })] }) }), _jsx("span", { className: cn(PILL_CLASS, 'rounded-r-[16px] bg-dc-badge-notification-background'), children: "Live" })] }));
}
