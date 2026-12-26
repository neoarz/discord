'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
const PLACES = {
    1: [{ size: 80, className: 'top-[16.6%] left-[25.6%]' }],
    2: [{ size: 60, className: 'top-[10%] left-[20.6%]' }, { size: 40, className: 'top-[57.5%] left-[54.9%]' }],
    3: [{ size: 60, className: 'top-[4.2%] left-[13.1%]' }, { size: 48, className: 'top-[25%] left-[56.9%]' }, { size: 40, className: 'top-[62.5%] left-[33.4%]' }],
    4: [{ size: 60, className: 'top-[4.2%] left-[16.2%]' }, { size: 48, className: 'top-[55%] left-[54.4%]' }, { size: 40, className: 'top-[63.3%] left-[22.5%]' }, { size: 40, className: 'top-[13.3%] left-[60%]' }],
};
const MAX_PLACES = 4;
/** An invite to a voice channel, sent from the call. It is the content of a Message. */
export function SystemMessageVoiceInviteCard({ serverName, channelName, users = [], authorAbsent, own, joined, loading, disabled, onAction }) {
    return (_jsxs("div", { className: "flex w-full flex-col gap-1", children: [_jsxs("div", { className: "relative isolate flex max-w-[432px] min-w-40 flex-col gap-4 overflow-hidden rounded-[8px] bg-dc-background-surface-high outline -outline-offset-1 outline-dc-border-subtle select-none", children: [_jsx("div", { className: "pointer-events-none absolute top-0 left-0 -z-1 size-full translate-x-[70%] rounded-full bg-[#0e4f35] blur-[130px]" }), _jsx("div", { className: "pointer-events-none absolute top-0 left-1/2 -z-1 aspect-square w-1/2 bg-[radial-gradient(circle_at_50%_50%,var(--dc-voice-dot)_0,var(--dc-voice-dot)_1.25px,transparent_1.25px)] bg-size-[5%_5%] bg-position-[-7.5%_0] mask-[radial-gradient(100%_50%_at_100%_50%,#000_0,transparent_100%)] [--dc-voice-dot:hsl(from_var(--dc-icon-voice-connected)_h_s_l/0.2)]" }), _jsxs("div", { className: "grid h-[136px] grid-cols-2 gap-6 px-4 pt-4", children: [_jsxs("div", { className: cn('flex min-w-0 flex-col items-start justify-between', users.length === 0 && 'col-span-2'), children: [_jsxs("button", { type: "button", className: "dc-focus-ring inline-flex max-w-full cursor-pointer items-center gap-0.5 rounded-[4px] text-[12px]/[16px] font-medium text-dc-text-muted hover:text-dc-interactive-text-hover", onClick: () => onAction?.('channel'), children: [_jsx(Icon, { name: "voice-normal", size: 12, className: "shrink-0" }), _jsxs("span", { className: "truncate", children: [serverName, " / ", channelName] }), _jsx(Icon, { name: "chevron-small-right", size: 12, className: "shrink-0" })] }), _jsxs("div", { className: "max-w-full", children: [_jsx("div", { className: "line-clamp-3 text-[16px]/[20px] font-medium", children: invitation(users.length, own, authorAbsent) }), users.length === 0 && _jsx("div", { className: "mt-0.5 text-[14px]/[18px] font-(--dc-weight-body) text-dc-text-muted", children: "No one is currently in voice" })] })] }), users.length > 0 && _jsx("div", { className: "flex justify-end", children: _jsx(Faces, { users: users }) })] }), _jsx("div", { className: "relative px-4 pb-4 before:absolute before:inset-x-0 before:-top-6 before:bottom-0 before:-z-1 before:bg-linear-to-b before:from-transparent before:to-dc-background-surface-high before:to-[24px]", children: _jsx(Button, { size: "sm", variant: joined ? 'secondary' : 'success', fullWidth: true, loading: loading, disabled: disabled, onClick: () => onAction?.(joined ? 'open' : 'join'), children: joined ? 'Open' : 'Join Voice' }) })] }), _jsxs("div", { className: "flex min-w-0 items-center gap-0.5 text-[14px]/[18px] font-medium text-dc-text-muted select-none", children: [_jsx(Icon, { name: "eye-slash", size: 14, className: "shrink-0" }), _jsx("span", { className: "truncate", children: "Only server members can see who's in voice" })] })] }));
}
function invitation(userCount, own = false, authorAbsent = false) {
    const start = own ? 'Sent an invite to join' : 'Invited you to join';
    if (userCount === 0)
        return `${start} voice`;
    const otherCount = authorAbsent ? userCount : userCount - 1;
    const others = `${otherCount} ${otherCount === 1 ? 'other' : 'others'}`;
    if (authorAbsent)
        return `${start} ${others} in voice`;
    return `${start} ${own ? 'you' : 'them'}${otherCount > 0 ? ` and ${others}` : ''} in voice`;
}
function Faces({ users }) {
    const hasOverflow = users.length > MAX_PLACES;
    const shown = hasOverflow ? users.slice(0, MAX_PLACES - 1) : users;
    const overflowCount = users.length - shown.length;
    const places = PLACES[Math.min(users.length, MAX_PLACES)] ?? [];
    return (_jsx("div", { className: "relative aspect-160/120 h-full", children: places.map(({ size, className }, index) => {
            const user = shown[index];
            const placeClass = cn('absolute rounded-full bg-dc-background-surface-high shadow-dc-medium motion-safe:transition-[top,left] motion-safe:duration-250 motion-safe:ease-in-out', className);
            if (!user)
                return _jsx("span", { className: cn(placeClass, 'flex size-10 items-center justify-center bg-dc-background-mod-strong text-[14px]/[18px] font-semibold'), children: overflowCount > 99 ? '>99' : `+${overflowCount}` }, "more");
            return (_jsx(Tooltip, { label: user.name, children: _jsx("img", { className: cn(placeClass, 'object-cover'), style: { width: size, height: size }, src: user.avatar, alt: "" }) }, user.name));
        }) }));
}
