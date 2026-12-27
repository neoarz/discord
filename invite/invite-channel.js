'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
import { ServerIcon } from '../server-icon/index.js';
import { SystemMessageVoiceInviteCard } from '../system-message/index.js';
import { InviteBox, InviteTarget, InviteText } from './invite-box.js';
import { InviteServerBadge } from './invite-server.js';
export function InviteChannel({ channelName, type = 'voice', invite, own, splash, loading, serverName, serverIcon, badge, boosts, voice, onJoin, className }) {
    if (voice && type === 'voice')
        return _jsx(VoiceInvite, { own: own, loading: loading, ...voice, serverName: serverName, channelName: channelName, onJoin: onJoin, className: className });
    const heading = invite || own || splash ? `${own ? 'You sent an invite' : "You've been invited"} to join a ${type} channel` : undefined;
    const title = _jsxs("span", { className: "flex items-center font-normal", children: [_jsx(Icon, { name: type === 'stage' ? 'stage' : 'voice-normal', size: 20, className: "shrink-0 text-dc-text-muted" }), _jsx("span", { className: "ml-1 truncate font-semibold", children: channelName })] });
    return (_jsxs(InviteBox, { strong: true, title: heading, splash: splash, className: className, children: [_jsxs("div", { className: "flex max-w-full flex-[1000_0_auto] items-center gap-4", children: [_jsx(ServerIcon, { name: serverName, src: serverIcon, size: 50, className: "shrink-0 rounded-[15px]" }), _jsx(InviteText, { title: _jsx(InviteTarget, { onClick: onJoin, children: title }), children: _jsxs("span", { className: "flex items-center gap-1 overflow-hidden", children: ["in ", serverName, _jsx(InviteServerBadge, { badge: badge, boosts: boosts })] }) })] }), _jsx("div", { className: "flex-1", children: _jsx(Button, { variant: "success", size: "md", fullWidth: true, loading: loading, onClick: onJoin, children: type === 'stage' ? 'Join Stage' : 'Join Voice' }) })] }));
}
const STREAM_BUTTONS = { live: 'Watch', watching: 'Watching', ended: 'Ended' };
export function InviteStream({ userName, state = 'live', own, serverName, serverIcon, channelName, joined, loading, voice, onWatch, className }) {
    if (voice && channelName)
        return _jsx(VoiceInvite, { own: own, loading: loading, ...voice, serverName: serverName, channelName: channelName, onJoin: onWatch, className: className });
    const isOver = state === 'ended';
    const openStream = !isOver && (joined ?? (state === 'watching' || own)) ? onWatch : undefined;
    const title = own ? (isOver ? 'You were live' : 'You are live!') : `${userName} ${isOver ? 'was live' : 'is live!'}`;
    return (_jsxs(InviteBox, { strong: true, title: "Invite to watch stream", className: className, children: [_jsxs("div", { className: "flex max-w-full flex-[1000_0_auto] items-center gap-4", children: [_jsx(InviteTarget, { label: serverName, onClick: openStream, children: _jsx(ServerIcon, { name: serverName, src: serverIcon, size: 50, className: "shrink-0 rounded-[15px]" }) }), _jsx(InviteText, { title: _jsx(InviteTarget, { onClick: openStream, children: title }), children: channelName ? _jsxs("span", { className: "flex items-center", children: [_jsx(Icon, { name: "voice-normal", size: 20, className: "shrink-0 text-dc-text-muted" }), _jsx("span", { className: "ml-1 truncate", children: channelName })] }) : `in ${serverName}` })] }), _jsx(Button, { variant: state === 'watching' ? 'secondary' : 'success', size: "md", disabled: state !== 'live', loading: loading, onClick: onWatch, children: STREAM_BUTTONS[state] })] }));
}
function VoiceInvite({ participants, authorInVoice, connected, onOpenChannel, onJoin, className, ...props }) {
    return (_jsx("div", { className: className, children: _jsx(SystemMessageVoiceInviteCard, { ...props, users: participants, authorAbsent: !authorInVoice, joined: connected, onAction: (action) => (action === 'channel' ? onOpenChannel : onJoin)?.() }) }));
}
