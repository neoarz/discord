'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Badge } from '../badge/index.js';
import { Button, buttonVariants } from '../button/index.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
import { CallTileFrame } from './call-tile-frame.js';
import { CallTileHelpLink, CallTileMessage, CallTileName } from './call-tile-parts.js';
import streamEndedImage from '../assets/stream-ended.js';
import streamHiddenImage from '../assets/stream-hidden.js';
import streamPreviewImage from '../assets/stream-preview.js';
const REDUCED_QUALITY = "The stream you're viewing currently has reduced video or audio quality. This may be due to network conditions.";
export function CallTileStream({ user, image, quality, state, errorCode = 2001, onClose, reduced, xbox, watching, muted, onToggleMute, onAddStream, size = 'md', ...props }) {
    const isWatched = watching && !state;
    const watch = _jsx(WatchButtons, { variant: state === 'hidden' ? 'secondary' : 'overlay-secondary', onAddStream: onAddStream });
    const messages = {
        ended: _jsx(StreamEnded, { onClose: onClose }),
        failed: _jsxs(CallTileMessage, { title: "Stream failed to start :(", errorCode: errorCode, action: "Close Stream", onAction: onClose, children: ["Having issues with your stream? ", _jsx(CallTileHelpLink, { article: "360040816151", children: "Let us try to help." })] }),
        hidden: _jsx(CallTileMessage, { image: streamHiddenImage, title: _jsx("span", { className: "@max-[195px]:hidden", children: "This stream has been hidden." }), children: _jsx("span", { className: "flex pt-2 @max-[195px]:pt-0", children: watch }) }),
        console: _jsx(StreamOnConsole, {}),
    };
    return (_jsx(CallTileFrame, { "aria-label": `Call tile, stream, ${user.name}`, size: size, title: _jsxs(_Fragment, { children: [_jsx(Icon, { name: xbox ? 'xbox-neutral' : 'screen', size: 16, className: "shrink-0" }), _jsx(CallTileName, { user: user })] }), muted: muted, onToggleMute: isWatched ? onToggleMute : undefined, center: state ? messages[state] : !watching && _jsx("span", { className: "pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden", children: watch }), corner: (isWatched || reduced) && (_jsxs(_Fragment, { children: [reduced && _jsx(Tooltip, { label: REDUCED_QUALITY, children: _jsx(Icon, { name: "circle-error", size: 20, className: "text-dc-yellow-300" }) }), isWatched && _jsx(CallTileLiveBadge, { quality: size === 'md' ? quality : undefined })] })), ...props, children: (!state || state === 'console') && (image
            ? _jsx("img", { src: image, alt: "", className: cn('size-full', isWatched ? 'object-contain' : 'object-cover', !watching && !state && 'opacity-15') })
            : _jsx("img", { src: streamPreviewImage, alt: "", className: "size-full object-cover @max-[340px]:hidden" })) }));
}
function WatchButtons({ variant, onAddStream }) {
    return (_jsxs("span", { className: "flex items-center justify-center gap-2", children: [_jsxs("span", { className: cn(buttonVariants({ variant }), 'pointer-events-none @max-[195px]:h-8 @max-[195px]:min-w-15 @max-[195px]:px-[11px] @max-[195px]:text-[14px]/[18px]'), children: [_jsx("span", { className: "@max-[175px]:hidden", children: "Watch Stream" }), _jsx("span", { className: "@[175px]:hidden", children: "Watch" })] }), onAddStream && _jsx(Button, { variant: variant, icon: "eye-plus", label: "Start watching multiple streams", className: "pointer-events-auto @max-[195px]:size-8 @max-[195px]:[&_svg]:size-4", onClick: onAddStream })] }));
}
function StreamEnded({ onClose }) {
    return (_jsx("span", { className: "pointer-events-none absolute inset-0 flex flex-wrap items-center justify-center overflow-hidden rounded-[8px] bg-[radial-gradient(100%_100%_at_50%_100%,var(--dc-modal-background)_60%,transparent_100%),linear-gradient(270deg,var(--dc-expressive-gradient-purple-start),var(--dc-expressive-gradient-purple-end))] p-1 text-center", children: _jsxs("span", { className: "w-full", children: [_jsx("img", { src: streamEndedImage, alt: "", className: "hidden h-[134px] w-full object-contain @min-[550px]:mb-12 @min-[550px]:block @min-[1000px]:h-[185px]" }), _jsx("span", { className: "mb-6 block text-[16px]/[20px] font-medium text-dc-text-strong @min-[550px]:text-[20px]/[24px]", children: "This stream has ended." }), _jsx(Button, { variant: "secondary", size: "sm", className: "pointer-events-auto", onClick: onClose, children: "Close Stream" })] }) }));
}
function StreamOnConsole() {
    return (_jsxs("span", { className: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center", children: [_jsx("span", { className: "px-2 text-center text-[16px]/[20px] font-semibold text-dc-text-overlay-light @max-[195px]:text-[14px]/[18px]", children: "Unavailable while connected via console" }), _jsx(Tooltip, { label: "Streams are not viewable while connected via console", children: _jsx(Icon, { name: "screen-slash", size: 24, className: "pointer-events-auto text-dc-text-overlay-light @max-[195px]:size-4" }) })] }));
}
const PILL_CLASS = 'flex h-4 items-center px-1.5 font-dc text-[12px]/[16px] font-semibold text-white uppercase';
export function CallTileLiveBadge({ quality, className }) {
    if (!quality)
        return _jsx(Badge, { variant: "notification", className: className, children: "Live" });
    const [resolution, fps] = quality.replace(/(\d+)\s+FPS/i, '$1FPS').split(/\s+(?=\d+FPS)/i);
    const premium = /(?:1080|1440|2160)p|4K|60\s*FPS/i.test(quality);
    return (_jsxs("span", { className: cn('flex items-center', className), children: [_jsxs("span", { className: cn(PILL_CLASS, 'gap-1 rounded-l-[16px] bg-dc-primary-500'), children: [premium && _jsx(Icon, { name: "nitro-wheel", size: 14 }), _jsx("span", { children: resolution }), fps && _jsx("span", { children: fps })] }), _jsx("span", { className: cn(PILL_CLASS, 'rounded-r-[16px] bg-dc-badge-notification-background'), children: "Live" })] }));
}
