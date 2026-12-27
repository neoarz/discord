'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Avatar } from '../avatar/index.js';
import { Button } from '../button/index.js';
import { ServerIcon } from '../server-icon/index.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
import { UserPanelButton } from '../user-panel/index.js';
const STATUSES = {
    connected: { label: 'Voice Connected', className: 'text-dc-text-feedback-positive' },
    'video-connected': { label: 'Video Connected', className: 'text-dc-text-feedback-positive' },
    connecting: { label: 'RTC Connecting', className: 'text-dc-text-feedback-warning' },
    starting: { label: 'Connecting', className: 'text-dc-text-feedback-warning' },
    authenticating: { label: 'Authenticating', className: 'text-dc-text-feedback-warning' },
    waiting: { label: 'Waiting for Voice Server', className: 'text-dc-text-feedback-warning' },
    'checking-route': { label: 'Checking Route', className: 'text-dc-text-feedback-warning' },
    'dtls-connecting': { label: 'DTLS Connecting', className: 'text-dc-text-feedback-warning' },
    'rtc-disconnected': { label: 'RTC Disconnected', className: 'text-dc-text-feedback-critical' },
    'no-route': { label: 'No Route', className: 'text-dc-text-feedback-critical' },
    disconnected: { label: 'Disconnected', className: 'text-dc-text-feedback-critical' },
};
const QUALITIES = {
    unknown: { icon: 'connection-unknown', className: 'bg-dc-background-mod-muted text-dc-interactive-icon' },
    fine: { icon: 'connection-fine', className: 'bg-dc-background-feedback-mod-positive' },
    average: { icon: 'connection-average', className: 'bg-dc-background-feedback-mod-warning' },
    bad: { icon: 'connection-bad', className: 'bg-dc-background-feedback-mod-critical' },
};
const KRISP_STOPPED = 'We disabled noise suppression to improve performance.';
const VOICE_SIGNS = {
    'server-deafened': { icon: 'headphones-deny', label: 'Server Deafened' },
    deafened: { icon: 'headphones-slash', label: 'Deafened' },
    'server-muted': { icon: 'microphone-deny', label: 'Server Muted' },
    'local-muted': { icon: 'microphone-deny', label: 'Muted for me' },
    muted: { icon: 'microphone-slash', label: 'Muted' },
};
/** Goes into `above` of a UserPanel. Children are VoicePanelActions. */
export function VoicePanel({ channelName, serverName, status = 'connected', quality = 'fine', ping, noiseSuppression, stage, musicMuted, onToggleMusic, deviceName, image, onTransfer, users, onUserClick, roleWarning, onDetails, onChannel, onNoiseSuppression, onDisconnect, className, children, ...props }) {
    const { label, className: statusClass } = STATUSES[status];
    const { icon, className: qualityClass } = QUALITIES[quality];
    const isConnected = status === 'connected' || status === 'video-connected';
    const details = status === 'video-connected' ? 'Video Details' : 'Voice Details';
    function openChannel(event) {
        event.stopPropagation();
        onChannel?.();
    }
    const panelClass = 'relative flex flex-col gap-2.5 rounded-t-[8px] border-b border-dc-border-muted p-3 font-dc';
    if (deviceName) {
        const channelIcon = stage ? 'stage' : 'voice-normal';
        return (_jsx("section", { "aria-label": "Voice", className: cn(panelClass, className), ...props, children: _jsxs("div", { className: "flex items-center gap-2 text-dc-icon-strong", children: [serverName ? _jsx(ServerIcon, { name: serverName, src: image, size: 32, className: "rounded-[8px]" }) : image ? _jsx(Avatar, { size: 32, src: image }) : _jsx("span", { className: "grid size-8 place-items-center rounded-[8px] bg-dc-background-mod-normal", children: _jsx(Icon, { name: channelIcon, size: 18 }) }), _jsxs("div", { className: "min-w-0 flex-1 font-medium", children: [_jsxs("button", { type: "button", onClick: openChannel, className: "dc-focus-ring flex max-w-full cursor-pointer items-center gap-1 rounded-[4px] hover:underline", children: [_jsx(Icon, { name: channelIcon, size: 16, className: "shrink-0" }), _jsx("span", { className: "truncate text-[16px]/[20px] text-dc-text-strong", children: channelName })] }), _jsxs("div", { className: "truncate text-[12px]/[16px] text-dc-text-feedback-positive", children: ["Connected on ", deviceName] })] }), _jsx(Button, { size: "sm", variant: "success", icon: "experimental-screen-transfer", label: "Transfer to This Device", onClick: onTransfer })] }) }));
    }
    const signal = (_jsx("button", { type: "button", "aria-label": details, className: cn('dc-focus-ring mt-1.5 mr-2 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] text-dc-text-muted shadow-[inset_0_0_0_1px_var(--dc-border-muted)]', qualityClass), onClick: onDetails, children: _jsx(Icon, { name: icon, size: 18 }) }));
    return (_jsxs("section", { "aria-label": "Voice", className: cn(panelClass, 'pt-1.5', className), ...props, children: [_jsxs("div", { className: "flex items-center", children: [_jsxs("div", { className: "flex min-w-0 flex-1 items-start", children: [isConnected && (ping === undefined || quality === 'unknown' ? signal : _jsx(Tooltip, { label: `${ping.toFixed(0)} ms`, children: signal })), _jsxs("div", { className: "-mt-px min-w-0 overflow-hidden pb-px", children: [_jsx("button", { type: "button", "aria-label": details, className: cn('group/status dc-focus-ring block max-w-full cursor-pointer rounded-[4px] text-left text-[16px]/[20px] font-medium', statusClass), onClick: onDetails, children: _jsxs("span", { className: "relative block overflow-hidden whitespace-nowrap", children: [_jsx("span", { className: "block pt-1 transition-[opacity,translate] duration-220 ease-[ease] group-hover/status:-translate-y-[107%] group-hover/status:opacity-0 motion-reduce:transition-none", children: label }), _jsx("span", { className: "absolute inset-0 translate-y-[107%] pt-1 opacity-0 transition-[opacity,translate] duration-220 ease-[ease] group-hover/status:translate-y-0 group-hover/status:opacity-100 motion-reduce:transition-none", children: details })] }) }), _jsx("button", { type: "button", className: "dc-focus-ring block max-w-full cursor-pointer truncate rounded-[4px] text-left text-[12px]/[16px] font-medium text-dc-text-subtle hover:underline", onClick: openChannel, children: serverName ? `${channelName} / ${serverName}` : channelName })] })] }), _jsxs("div", { className: "flex shrink-0 gap-1 pt-1", children: [stage && musicMuted !== undefined
                                ? _jsx(UserPanelButton, { icon: musicMuted ? 'music-slash' : 'music', label: musicMuted ? 'Unmute Music' : 'Mute Music', onClick: onToggleMusic })
                                : noiseSuppression === 'stopped'
                                    ? _jsx(Tooltip, { label: KRISP_STOPPED, open: true, children: _jsx("span", { children: _jsx(UserPanelButton, { icon: "waveform-slash", label: KRISP_STOPPED, disabled: true }) }) })
                                    : typeof noiseSuppression === 'boolean' && _jsx(UserPanelButton, { icon: noiseSuppression ? 'waveform' : 'waveform-slash', label: "Noise Suppression powered by Krisp", onClick: onNoiseSuppression }), _jsx(UserPanelButton, { icon: "phone-hang-up", label: stage ? 'Disconnect Quietly' : 'Disconnect', onClick: onDisconnect })] })] }), users && users.length > 0 && _jsx(VoiceUsers, { users: users, onUserClick: onUserClick }), children, roleWarning && _jsx(RoleWarning, { warning: roleWarning }, roleWarning)] }));
}
function VoiceUsers({ users, onUserClick }) {
    const row = useRef(null);
    const [expanded, setExpanded] = useState(false);
    const [capacity, setCapacity] = useState(7);
    useLayoutEffect(() => {
        const element = row.current;
        if (!element)
            return;
        const measure = () => setCapacity(Math.floor((element.offsetWidth + 4) / 28));
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(element);
        return () => observer.disconnect();
    }, []);
    const overflows = users.length > capacity;
    const visible = overflows && !expanded ? users.slice(0, Math.max(1, capacity - 1)) : users;
    return (_jsx("div", { className: "dc-scrollbar-thin -mr-[7px] -ml-[3px] max-h-[132px] min-h-6 overflow-y-auto pl-1", children: _jsxs("div", { ref: row, role: "group", "aria-label": "Voice Users", className: cn('flex items-center gap-1', expanded && 'flex-wrap'), children: [visible.map((user, index) => {
                    const sign = user.voiceStatus && VOICE_SIGNS[user.voiceStatus];
                    const label = sign ? `${user.name}, ${sign.label}` : user.name;
                    return (_jsx(Tooltip, { label: label, children: _jsxs("button", { type: "button", "aria-label": label, className: "dc-focus-ring relative size-6 shrink-0 cursor-pointer overflow-hidden rounded-full", onClick: () => onUserClick?.(user), children: [_jsx("img", { className: "size-full object-cover", src: user.avatar, alt: "" }), sign && _jsx(Icon, { name: sign.icon, size: 16, className: cn('absolute inset-0 box-content bg-black/28 p-1 text-white', user.voiceStatus?.startsWith('server-') && 'text-dc-red-400') }), user.speaking && _jsx("span", { className: "absolute inset-0 rounded-full shadow-[inset_0_0_0_2px_var(--dc-status-speaking),inset_0_0_0_3px_var(--dc-background-base-lower)]" })] }) }, index));
                }), overflows && _jsx(Button, { size: "sm", icon: expanded ? 'minus' : 'plus-small', label: expanded ? 'Minimize' : 'Show All Users', className: "[&_svg]:size-6", onClick: () => setExpanded(!expanded) })] }) }));
}
function RoleWarning({ warning }) {
    const [dismissed, setDismissed] = useState(false);
    if (dismissed)
        return null;
    return (_jsxs("div", { className: "absolute bottom-24 left-1.5 z-1000 flex max-w-[196px] box-content flex-col items-center rounded-[4px] bg-dc-background-surface-high p-4 text-center", children: [_jsx("span", { className: "mb-4 text-[14px]/[18px] font-normal", children: warning === 'hidden'
                    ? 'This voice channel is not visible to the role(s) you are viewing as. You will no longer see this channel once you disconnect.'
                    : "View as Role does not reflect a role's voice restrictions, including priority speaker and suppression." }), _jsx(Button, { size: "sm", fullWidth: true, onClick: () => setDismissed(true), children: "Dismiss" })] }));
}
export function VoicePanelActions({ className, ...props }) {
    return _jsx("div", { className: cn('grid auto-cols-fr grid-flow-col gap-2', className), ...props });
}
export function VoicePanelAction({ icon, label, selected, open, unread, text, hovered, className, ...props }) {
    return (_jsx(Tooltip, { label: label, children: _jsxs("button", { type: "button", "aria-label": label, "aria-pressed": open ?? selected, "data-discord-hovered": hovered || undefined, className: cn('dc-focus-ring flex h-8 w-full cursor-pointer items-center justify-center rounded-[8px] border transition-colors duration-100 ease-in-out disabled:cursor-not-allowed disabled:opacity-30', selected
                ? 'border-dc-opacity-green-12 bg-dc-opacity-green-12 text-dc-green-new-30 dc-hover:bg-dc-opacity-green-24 dc-hover:active:bg-dc-opacity-green-36'
                : 'border-dc-border-muted bg-dc-control-secondary-background text-dc-control-secondary-text enabled:dc-hover:bg-dc-control-secondary-background-hover', open && 'bg-dc-background-mod-strong text-dc-interactive-text-active', className), ...props, children: [_jsxs("span", { className: "relative flex", children: [_jsx(Icon, { name: icon, size: 20, className: cn(unread && 'mask-[radial-gradient(circle_at_17px_17px,transparent_5px,#000_5.5px)]') }), unread && _jsx("span", { className: "absolute right-0 bottom-0 size-1.5 rounded-full bg-dc-blurple-50" })] }), text && _jsx("span", { className: "ml-2 text-[16px]/[18px] font-medium", children: text })] }) }));
}
