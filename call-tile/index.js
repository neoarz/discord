'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Avatar, useAvatarColor } from '../avatar/index.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
import { CallTileFrame } from './call-tile-frame.js';
import { CallTileHelpLink, CallTileMessage, CallTileName } from './call-tile-parts.js';
import cameraFailedImage from '../assets/camera-failed.js';
export { CallTileActivity } from './call-tile-activity.js';
export { CallTileLiveBadge, CallTileStream } from './call-tile-stream.js';
const PLATFORM_ICONS = { mobile: 'mobile-phone', xbox: 'xbox-neutral', playstation: 'playstation-neutral', quest: 'vr-headset' };
const CONNECTIONS = {
    bad: 'User may be having trouble connecting to the call.',
    lost: 'Discord is having trouble connecting to the call.',
};
const TILE_COLOR = '#121214';
export function CallTile({ user, image, selected, color, speaking, muted, deafened, serverMuted, serverDeafened, soundboardMuted, ringing, playingSound, blocked, ignored, guest, platform, unstable, connection, cameraError, onRetryCamera, game, onGift, size = 'md', className, ...props }) {
    const icons = [
        { icon: 'headphones-deny', shown: serverDeafened },
        { icon: 'microphone-deny', shown: serverMuted },
        { icon: 'headphones-slash', shown: deafened },
        { icon: 'microphone-slash', shown: muted },
        { icon: 'soundboard-deny', shown: soundboardMuted },
    ];
    const showsAvatar = !image || selected || blocked || ignored || Boolean(unstable);
    const picture = useAvatarColor(user.avatar, showsAvatar && !color);
    const failed = cameraError !== undefined && !selected;
    const showsNotice = !props.idle && unstable !== 'icon';
    const icon = icons.find(({ shown }) => shown)?.icon;
    return (_jsxs(CallTileFrame, { "aria-label": `Call tile, ${user.name}`, size: size, selectedIcon: selected ? (image || cameraError !== undefined ? 'video' : 'phone') : undefined, className: cn(ringing && 'opacity-30 after:pointer-events-none after:absolute after:-inset-[3px] after:rounded-[12px] after:border-[3px] after:border-dc-interactive-text-active motion-safe:after:animate-dc-outgoing-call', className), title: (_jsxs(_Fragment, { children: [icon && _jsx(Icon, { name: icon, size: 16, className: "shrink-0" }), blocked && _jsx("span", { className: "rounded-full bg-white p-0.5", children: _jsx(Icon, { name: "deny", size: 12, className: "text-dc-red-400" }) }), ignored && _jsx(Icon, { name: "eye-slash", size: 12, className: "m-0.5 shrink-0 text-dc-interactive-icon" }), !props.idle && platform && _jsx(Icon, { name: PLATFORM_ICONS[platform], size: 16, className: "shrink-0" }), !props.idle && _jsx(CallTileName, { user: user, children: guest && ' (Guest)' })] })), game: game, onGift: onGift, speaking: speaking, playingSound: playingSound, corner: connection && (_jsx(Tooltip, { label: CONNECTIONS[connection], side: "bottom", children: connection === 'bad'
                ? _jsx(Icon, { name: "circle-error", size: 24, className: "text-dc-yellow-300" })
                : _jsx("span", { className: "rounded-full bg-dc-control-overlay-secondary-background p-1.5", children: _jsx(Icon, { name: "connection-unknown", size: 20, className: "text-dc-icon-feedback-warning" }) }) })), center: failed && (_jsxs(CallTileMessage, { image: cameraFailedImage, title: "Failed to start camera", errorCode: cameraError, action: "Try again", onAction: onRetryCamera, children: ["Having issues with video calls? ", _jsx(CallTileHelpLink, { article: "360045138471", children: "Let us try to help." })] })), ...props, children: [!failed && (!showsAvatar ? _jsx("img", { src: image, alt: "", className: "size-full object-contain" }) : (_jsx("span", { "data-discord-pending": picture.isPending || undefined, className: cn('flex size-full items-center justify-center', (blocked || ignored) && 'opacity-50'), style: { background: color ?? picture.color ?? TILE_COLOR }, children: _jsx(Avatar, { src: user.avatar, size: 80, className: "@max-[124px]:size-10!", decoration: user.decoration }) }))), unstable && (_jsxs("span", { className: cn('absolute flex max-w-full items-center gap-1 bg-dc-control-overlay-secondary-background text-[14px]/[18px] text-dc-control-overlay-secondary-text', size === 'sm' ? 'top-1 left-1' : 'top-3 left-3', showsNotice ? 'rounded-[8px] pr-3' : 'ml-2 rounded-full @max-[195px]:ml-1'), children: [_jsx(Icon, { name: "video-slash", size: 20, className: cn('box-content shrink-0 p-1.5 @max-[195px]:size-4 @max-[195px]:p-1', showsNotice && 'ml-2 @max-[195px]:ml-1') }), showsNotice && _jsx("span", { className: "truncate text-dc-text", children: "Unstable internet connection" })] }))] }));
}
