'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
import { Popout } from '../popout/index.js';
import { Tooltip } from '../tooltip/index.js';
const PLACES = {
    1: [{ size: 80, className: 'top-[16.6%] left-[25.6%]' }],
    2: [{ size: 60, className: 'top-[10%] left-[20.6%]' }, { size: 40, className: 'top-[57.5%] left-[54.9%]' }],
    3: [{ size: 60, className: 'top-[4.2%] left-[13.1%]' }, { size: 48, className: 'top-[25%] left-[56.9%]' }, { size: 40, className: 'top-[62.5%] left-[33.4%]' }],
    4: [{ size: 60, className: 'top-[4.2%] left-[16.2%]' }, { size: 48, className: 'top-[55%] left-[54.4%]' }, { size: 40, className: 'top-[63.3%] left-[22.5%]' }, { size: 40, className: 'top-[13.3%] left-[60%]' }],
};
const MAX_PLACES = 4;
/** An invite to a voice channel, sent from the call. It is the content of a Message. */
export function SystemMessageVoiceInviteCard({ serverName, channelName, users = [], authorAbsent, own, joined, loading, disabled, onUserClick, onAction }) {
    const faces = useRef(null);
    function moveFaces({ currentTarget, clientX, clientY }) {
        if (!faces.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
            return;
        const card = currentTarget.getBoundingClientRect();
        const group = faces.current.getBoundingClientRect();
        const x = (clientX - card.left) / card.width * 2 - 1;
        const y = (clientY - card.top) / card.height * 2 - 1;
        const distance = Math.hypot(clientX - group.left - group.width / 2, clientY - group.top - group.height / 2);
        const scale = 1 + 0.08 * Math.exp(-distance / (0.2 * Math.hypot(card.width, card.height)));
        faces.current.style.transform = `translate3d(${x * 6}px, ${y * 6}px, 0) scale(${scale})`;
    }
    return (_jsxs("div", { className: "flex w-full flex-col gap-1", children: [_jsxs("div", { onMouseMove: moveFaces, onMouseLeave: () => { if (faces.current)
                    faces.current.style.transform = ''; }, className: "relative isolate flex max-w-[432px] min-w-40 flex-col gap-4 overflow-hidden rounded-[8px] bg-dc-background-surface-high outline -outline-offset-1 outline-dc-border-subtle select-none", children: [_jsx("div", { className: "pointer-events-none absolute top-0 left-0 -z-1 size-full translate-x-[70%] rounded-full bg-[#0e4f35] blur-[130px]" }), _jsx("div", { className: "pointer-events-none absolute top-0 left-1/2 -z-1 aspect-square w-1/2 bg-[radial-gradient(circle_at_50%_50%,var(--dc-voice-dot)_0,var(--dc-voice-dot)_1.25px,transparent_1.25px)] bg-size-[5%_5%] bg-position-[-7.5%_0] mask-[radial-gradient(100%_50%_at_100%_50%,#000_0,transparent_100%)] [--dc-voice-dot:hsl(from_var(--dc-icon-voice-connected)_h_s_l/0.2)]" }), _jsxs("div", { className: "grid h-[136px] grid-cols-2 gap-6 px-4 pt-4", children: [_jsxs("div", { className: cn('flex min-w-0 flex-col items-start justify-between', users.length === 0 && 'col-span-2'), children: [_jsxs("button", { type: "button", className: "dc-focus-ring inline-flex max-w-full cursor-pointer items-center gap-0.5 rounded-[4px] text-[12px]/[16px] font-medium text-dc-text-muted hover:text-dc-interactive-text-hover", onClick: () => onAction?.('channel'), children: [_jsx(Icon, { name: "voice-normal", size: 12, className: "shrink-0" }), _jsxs("span", { className: "truncate", children: [serverName, " / ", channelName] }), _jsx(Icon, { name: "chevron-small-right", size: 12, className: "shrink-0" })] }), _jsxs("div", { className: "max-w-full", children: [_jsx("div", { className: "line-clamp-3 text-[16px]/[20px] font-medium", children: invitation(users.length, own, authorAbsent) }), users.length === 0 && _jsx("div", { className: "mt-0.5 text-[14px]/[18px] font-(--dc-weight-body) text-dc-text-muted", children: "No one is currently in voice" })] })] }), users.length > 0 && _jsx("div", { className: "flex justify-end", children: _jsx(Faces, { ref: faces, users: users, onUserClick: onUserClick }) })] }), _jsx("div", { className: "relative px-4 pb-4 before:absolute before:inset-x-0 before:-top-6 before:bottom-0 before:-z-1 before:bg-linear-to-b before:from-transparent before:to-dc-background-surface-high before:to-[24px]", children: _jsx(Button, { variant: joined ? 'secondary' : 'success', fullWidth: true, loading: loading, disabled: disabled, onClick: () => onAction?.(joined ? 'open' : 'join'), children: joined ? 'Open' : 'Join Voice' }) })] }), _jsxs("div", { className: "flex min-w-0 items-center gap-0.5 text-[14px]/[18px] font-medium text-dc-text-muted select-none", children: [_jsx(Icon, { name: "eye-slash", size: 14, className: "shrink-0" }), _jsx("span", { className: "truncate", children: "Only server members can see who's in voice" })] })] }));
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
function Faces({ users, onUserClick, ref }) {
    const hasOverflow = users.length > MAX_PLACES;
    const shown = hasOverflow ? users.slice(0, MAX_PLACES - 1) : users;
    const places = PLACES[Math.min(users.length, MAX_PLACES)] ?? [];
    return (_jsx("div", { ref: ref, className: "relative aspect-160/120 h-full motion-safe:transition-transform motion-reduce:transform-none!", children: places.map(({ size, className }, index) => {
            const user = shown[index];
            const placeClass = cn('absolute rounded-full bg-dc-background-surface-high shadow-dc-medium motion-safe:transition-[top,left] motion-safe:duration-250 motion-safe:ease-in-out', className);
            if (!user)
                return _jsx(Overflow, { users: users, onUserClick: onUserClick, className: placeClass }, "more");
            return (_jsx(Tooltip, { label: user.name, children: _jsx("img", { className: cn(placeClass, 'object-cover'), style: { width: size, height: size }, src: user.avatar, alt: "" }) }, `${user.avatar}-${index}`));
        }) }));
}
function Overflow({ users, className, onUserClick }) {
    const [open, setOpen] = useState(false);
    const timer = useRef(undefined);
    const trigger = useRef(null);
    const panel = useRef(null);
    const count = users.length - MAX_PLACES + 1;
    useEffect(() => () => clearTimeout(timer.current), []);
    function show() {
        clearTimeout(timer.current);
        setOpen(true);
    }
    function leave() {
        clearTimeout(timer.current);
        timer.current = setTimeout(() => {
            if (!trigger.current?.matches(':hover, :focus') && !panel.current?.matches(':hover, :focus-within'))
                setOpen(false);
        }, 300);
    }
    const events = { onMouseEnter: show, onMouseLeave: leave, onFocus: show, onBlur: leave };
    const list = (_jsx("div", { ref: panel, ...events, className: "flex max-h-[40vh] w-[200px] flex-col overflow-hidden rounded-[12px] bg-dc-background-surface-high p-4 font-dc shadow-[inset_0_0_0_1px_var(--dc-border-subtle),var(--dc-shadow-high)]", children: _jsx("div", { className: "dc-scrollbar-thin flex flex-col gap-0.5 overflow-y-auto rounded-[12px] px-2", children: users.map((user, index) => (_jsxs("button", { type: "button", className: "dc-focus-ring flex shrink-0 cursor-pointer items-center rounded-[4px] px-2 py-1.5 text-left text-[14px]/[18px] font-medium text-dc-text hover:bg-dc-interactive-background-hover", onClick: (event) => {
                    event.stopPropagation();
                    onUserClick?.(user);
                }, children: [_jsx("img", { className: "mr-2 size-6 shrink-0 rounded-full object-cover", src: user.avatar, alt: "" }), _jsx("span", { className: "truncate", children: user.name })] }, `${user.avatar}-${index}`))) }) }));
    return (_jsx(Popout, { content: list, open: open, onOpenChange: setOpen, children: _jsx("button", { ref: trigger, ...events, type: "button", className: cn(className, 'dc-focus-ring flex size-10 items-center justify-center bg-dc-background-mod-strong text-[14px]/[18px] font-semibold'), onClick: (event) => {
                event.stopPropagation();
                show();
            }, children: count > 99 ? '>99' : `+${count}` }) }));
}
