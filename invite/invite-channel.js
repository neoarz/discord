'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
import { ServerIcon } from '../server-icon/index.js';
import { InviteBox, InviteText } from './invite-box.js';
import { InviteServerBadge } from './invite-server.js';
export function InviteChannel({ channelName, type = 'voice', serverName, serverIcon, badge, boosts, onJoin, className }) {
    const title = _jsxs("span", { className: "flex items-center font-normal", children: [_jsx(Icon, { name: type === 'stage' ? 'stage' : 'voice-normal', size: 20, className: "shrink-0 text-dc-text-muted" }), _jsx("span", { className: "ml-1 truncate font-semibold", children: channelName })] });
    return (_jsxs(InviteBox, { strong: true, className: className, children: [_jsxs("div", { className: "flex max-w-full flex-[1000_0_auto] items-center gap-4", children: [_jsx(ServerIcon, { name: serverName, src: serverIcon, size: 50, className: "shrink-0 rounded-[15px]" }), _jsx(InviteText, { title: title, children: _jsxs("span", { className: "flex items-center gap-1 overflow-hidden", children: ["in ", serverName, _jsx(InviteServerBadge, { badge: badge, boosts: boosts })] }) })] }), _jsx("div", { className: "flex-1", children: _jsx(Button, { variant: "success", size: "md", fullWidth: true, onClick: onJoin, children: type === 'stage' ? 'Join Stage' : 'Join Voice' }) })] }));
}
const STREAM_BUTTONS = { live: 'Watch', watching: 'Watching', ended: 'Ended' };
export function InviteStream({ userName, state = 'live', own, serverName, serverIcon, channelName, loading, onWatch, className }) {
    const isOver = state === 'ended';
    const title = own ? (isOver ? 'You were live' : 'You are live!') : `${userName} ${isOver ? 'was live' : 'is live!'}`;
    return (_jsxs(InviteBox, { strong: true, title: "Invite to watch stream", className: className, children: [_jsxs("div", { className: "flex max-w-full flex-[1000_0_auto] items-center gap-4", children: [_jsx(ServerIcon, { name: serverName, src: serverIcon, size: 50, className: "shrink-0 rounded-[15px]" }), _jsx(InviteText, { title: title, children: channelName ? _jsxs("span", { className: "flex items-center", children: [_jsx(Icon, { name: "voice-normal", size: 20, className: "shrink-0 text-dc-text-muted" }), _jsx("span", { className: "ml-1 truncate", children: channelName })] }) : `in ${serverName}` })] }), _jsx(Button, { variant: state === 'watching' ? 'secondary' : 'success', size: "md", disabled: state !== 'live', loading: loading, onClick: onWatch, children: STREAM_BUTTONS[state] })] }));
}
