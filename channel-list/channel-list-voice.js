'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Avatar } from '../avatar/index.js';
import { Badge } from '../badge/index.js';
import { DisplayName } from '../display-name/index.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
const PLATFORM_ICONS = { xbox: 'xbox-neutral', playstation: 'playstation-neutral', quest: 'vr-headset' };
const CRITICAL_CLASS = 'text-dc-icon-feedback-critical';
const RING_CLASS = 'after:absolute after:inset-0 after:rounded-full';
const RINGING_CLASS = 'animate-[dc-ringing-user_2.5s_ease-out_infinite] opacity-30';
const SELECTED_CLASS = 'bg-dc-interactive-background-selected text-dc-interactive-text-active in-dc-hover:bg-dc-interactive-background-selected in-dc-hover:text-dc-interactive-text-active dc-hover:bg-dc-interactive-background-selected dc-hover:text-dc-interactive-text-active active:bg-dc-interactive-background-selected';
export function ChannelListVoiceUser({ user, speaking, playingSound, priority, guest, size = 'sm', selected, connecting, ringing, game, hovered, onClick, onStopRinging, children, ...signs }) {
    return (_jsxs("div", { "data-discord-voice-user": true, className: "relative mr-2 ml-9 [&:not(:has(+[data-discord-voice-user]))]:mb-2", "data-discord-hovered": hovered || undefined, children: [_jsxs("button", { type: "button", className: cn('dc-focus-ring group/user flex w-full cursor-pointer items-center gap-2 rounded-[8px] px-2 text-[14px]/[18px] font-medium text-dc-channels in-dc-hover:bg-dc-interactive-background-hover in-dc-hover:text-dc-interactive-text-hover dc-hover:bg-dc-interactive-background-hover dc-hover:text-dc-interactive-text-hover active:bg-dc-interactive-background-active', size === 'lg' ? 'h-[38px]' : 'h-8', speaking && 'text-dc-interactive-text-active', selected && SELECTED_CLASS, connecting && 'opacity-60'), onClick: onClick, children: [priority && _jsx(Tooltip, { label: "Priority Speaker", children: _jsx("span", { className: cn('absolute top-1/2 -left-4 size-1.5 -translate-y-1/2 rounded-full bg-dc-text-muted', speaking && 'bg-dc-green-360') }) }), _jsx(Avatar, { src: user.avatar, size: size === 'lg' ? 30 : 24, className: cn('rounded-full', ringing && RINGING_CLASS, (speaking || playingSound) && RING_CLASS, playingSound ? 'after:shadow-[inset_0_0_0_2px_var(--dc-brand-500),inset_0_0_0_3px_var(--dc-background-base-lower)]' : speaking && 'after:shadow-[inset_0_0_0_2px_var(--dc-status-speaking),inset_0_0_0_3px_var(--dc-background-base-lower)]') }), _jsxs("span", { className: "flex min-w-0 flex-1 items-center overflow-hidden", children: [_jsx(DisplayName, { ...user.nameStyle, effect: undefined, className: cn('max-w-full shrink-0 truncate text-inherit', ringing && RINGING_CLASS), children: user.name }), guest && _jsx("span", { className: "shrink-0 whitespace-pre text-dc-text-feedback-positive", children: " (Guest)" }), children && _jsx("span", { className: "flex min-w-0 overflow-hidden mask-r-from-[calc(100%-8px)] pr-2 pl-1", children: children })] }), _jsx(ChannelListVoiceUserSigns, { ...signs }), game && !ringing && _jsx(Tooltip, { label: `Playing ${game.name}`, children: _jsx("img", { src: game.iconUrl, alt: "", className: "size-4 shrink-0 rounded-[4px]" }) }), ringing && onStopRinging && _jsx("span", { "aria-hidden": true, className: "hidden w-4 shrink-0 in-dc-hover:block" })] }), ringing && onStopRinging && (_jsx(Tooltip, { label: "Stop Ringing", children: _jsx("button", { type: "button", "aria-label": "Stop Ringing", className: "dc-focus-ring absolute top-1/2 right-2 hidden -translate-y-1/2 cursor-pointer rounded-[4px] text-dc-icon-feedback-critical focus-visible:block in-dc-hover:block", onClick: onStopRinging, children: _jsx(Icon, { name: "phone-hang-up", size: 16 }) }) }))] }));
}
function ChannelListVoiceUserSigns({ muted, deafened, serverMuted, serverDeafened, localMuted, soundboardMuted, unstable, platform, watching, activity, video, live }) {
    const isMuted = muted || serverMuted || localMuted || deafened || serverDeafened;
    const muteLabel = (localMuted && 'Muted by you') || (serverMuted && 'Server Muted') || 'Muted';
    const signs = [
        { icon: 'soundboard-deny', label: 'Soundboard muted by you', shown: soundboardMuted },
        { icon: localMuted || serverMuted ? 'microphone-deny' : 'microphone-slash', label: muteLabel, shown: isMuted, className: cn(serverMuted && CRITICAL_CLASS) },
        { icon: serverDeafened ? 'headphones-deny' : 'headphones-slash', label: serverDeafened ? 'Server Deafened' : 'Deafened', shown: deafened || serverDeafened, className: cn(serverDeafened && CRITICAL_CLASS) },
        { icon: 'video', label: 'Video', shown: video },
        { icon: 'circle-error', label: 'User may be having trouble connecting to the call.', shown: unstable, className: 'text-dc-yellow-300 dc-light:text-dc-yellow-400' },
        { icon: 'apps', label: activity, shown: activity !== undefined },
        ...(platform ? [{ icon: PLATFORM_ICONS[platform], shown: true }] : []),
        { icon: 'eye', label: 'Watching Stream', shown: watching },
    ];
    const shown = signs.filter((sign) => sign.shown);
    if (shown.length === 0 && !live)
        return null;
    return (_jsxs("span", { className: "flex shrink-0 items-center gap-1", children: [shown.map(({ icon, label, className }) => {
                const sign = _jsx(Icon, { name: icon, size: 16, className: cn('text-dc-channels', className) }, icon);
                return label ? _jsx(Tooltip, { label: label, children: sign }, icon) : sign;
            }), live && _jsx(Badge, { variant: "notification", children: "Live" })] }));
}
export function ChannelListAudience({ count }) {
    return (_jsxs("div", { "data-discord-voice-user": true, className: "mt-1 mr-2 mb-2 ml-9 flex h-6 items-center gap-2 pl-2 text-[14px]/[18px] font-medium text-dc-text-muted", children: [_jsx("span", { className: "flex size-6 items-center justify-center rounded-full bg-dc-background-base-lowest", children: _jsx(Icon, { name: "headphones", size: 16, className: "text-dc-interactive-text" }) }), count, " in audience"] }));
}
const LONG_NUMBER = 100;
export function ChannelListUserLimit({ count, limit, video }) {
    const text = (value) => `${value}`.padStart(2, '0');
    return (_jsxs("span", { className: "grid h-5 shrink-0 grid-cols-[1fr_auto] overflow-hidden rounded-[12px] border border-dc-border-normal bg-dc-background-base-low text-[12px]/[16px] font-medium text-dc-text-subtle tabular-nums", children: [_jsxs("span", { className: cn('flex items-center px-1', video ? (count >= LONG_NUMBER ? 'w-14' : 'w-12') : count >= LONG_NUMBER ? 'w-auto' : 'w-7'), children: [video && _jsx(Icon, { name: "video", size: 16, className: "mr-1 shrink-0" }), text(count)] }), _jsx("span", { className: cn('relative flex items-center bg-dc-background-mod-strong pr-1 pl-0.5 before:absolute before:top-0 before:-left-1.5 before:h-5 before:w-1.5 before:bg-dc-background-mod-strong before:[clip-path:polygon(100%_0,100%_100%,0_100%)]', limit >= LONG_NUMBER ? 'w-auto' : 'w-5'), children: text(limit) })] }));
}
