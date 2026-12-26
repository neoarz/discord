'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Badge } from '../badge/index.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
const STATES = {
    scheduled: { icon: 'calendar', iconClass: 'text-dc-text-brand', textClass: 'text-dc-text' },
    new: { icon: 'calendar', iconClass: '', textClass: 'text-dc-text' },
    soon: { icon: 'calendar', iconClass: 'text-dc-text-brand', textClass: 'text-dc-text-brand' },
    live: { icon: 'calendar', iconClass: 'text-dc-text-feedback-positive', textClass: 'text-dc-text-feedback-positive' },
    over: { icon: 'clock', iconClass: 'text-dc-text-brand', textClass: 'text-dc-text' },
    canceled: { icon: 'calendar', iconClass: 'text-dc-text-feedback-critical', textClass: 'text-dc-text' },
};
export function EventCardStatus({ time, endTime, startTime, state = 'scheduled', recurrence, className }) {
    const { icon, iconClass, textClass } = STATES[state];
    const isLive = state === 'live';
    const content = (_jsxs("div", { className: cn('flex min-w-0 font-dc', recurrence ? 'items-start' : 'items-center', className), children: [state === 'new' ? _jsx("span", { className: "mr-2 inline-flex h-5 shrink-0 items-center", children: _jsx(Badge, { variant: "primary", children: "New" }) }) : _jsx(Icon, { name: icon, size: 20, className: cn('shrink-0', iconClass) }), _jsxs("div", { className: "ml-2 min-w-0", children: [_jsx("div", { className: cn('text-[14px]/[18px] font-semibold', isLive && endTime ? 'text-dc-text' : textClass), children: isLive && endTime ? _jsxs(_Fragment, { children: [_jsx("span", { className: textClass, children: time }), ` — Ends ${endTime}`] }) : [time, endTime].filter(Boolean).join(' — ') }), recurrence && _jsx("div", { className: "text-[12px]/[16px] text-dc-text", children: recurrence })] })] }));
    return startTime ? _jsx(Tooltip, { label: startTime, side: "right", children: content }) : content;
}
