'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Avatar } from '../avatar/index.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
import { MarkdownInline } from '../markdown/index.js';
import { Tooltip } from '../tooltip/index.js';
import { EventCardActions } from './event-card-actions.js';
import { EventCardSeries } from './event-card-series.js';
import { EventCardStatus } from './event-card-status.js';
export { EventCardActions } from './event-card-actions.js';
export { EventCardSeries } from './event-card-series.js';
export { EventCardStatus } from './event-card-status.js';
const LOCATION_ICONS = { voice: 'voice-normal', stage: 'stage', external: 'location' };
const LOCKED_ICONS = { ...LOCATION_ICONS, voice: 'voice-lock', stage: 'stage-lock' };
const MAX_SPEAKERS = 5;
export function EventCard({ title, description, image, user, interestedCount = 0, location, locationType = 'voice', private: isPrivate, speakers = [], speakerCount = speakers.length, occurrences, expandable, readOnly, imagePlacement = readOnly ? 'banner' : 'thumbnail', ageNotice, className, onClick, onSelectOccurrence, onMoreOccurrence, onExpand, time, endTime, startTime, state, recurrence, ...actions }) {
    const hasDates = occurrences && occurrences.length > 0;
    const interest = interestLabel(interestedCount);
    function openFromCard(event) {
        if (event.target instanceof Element && !event.target.closest('button, a'))
            onClick?.();
    }
    return (_jsxs("article", { "aria-label": title, className: cn('w-full min-w-0 rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-higher font-dc text-dc-text transition-colors duration-100', actions.joined && 'border-dc-status-positive-background', readOnly || actions.visiting ? 'cursor-default' : 'cursor-pointer', !readOnly && 'hover:bg-dc-background-surface-highest', className), onClick: openFromCard, children: [_jsxs("div", { className: cn('p-4', hasDates && 'pb-0'), children: [image && _jsx("img", { className: cn('mb-4 max-w-none rounded-t-[8px] object-cover', imagePlacement === 'banner' ? '-mx-[17px] -mt-[17px] h-41 w-[calc(100%+34px)]' : '-mx-4 -mt-4 h-30 w-[calc(100%+32px)]'), src: image, alt: "" }), _jsxs("div", { className: "mb-3 flex flex-wrap gap-1", children: [_jsx(EventCardStatus, { time: time, endTime: endTime, startTime: startTime, state: state, recurrence: recurrence }), _jsx("span", { className: "ml-auto" }), user && _jsx(Tooltip, { label: `Created by ${user.name}`, children: _jsx(Avatar, { role: "img", "aria-label": user.name, src: user.avatar, size: 20, className: "mr-2" }) }), _jsx(Tooltip, { label: interest, children: _jsxs("span", { role: "group", "aria-label": interest, className: "mb-auto flex h-5 shrink-0 items-center rounded-[12px] bg-dc-background-base-lowest px-2 text-[14px]/[18px]", children: [_jsx(Icon, { name: "group", size: 12, className: "mr-1" }), interestedCount] }) })] }), _jsx("button", { type: "button", className: "dc-focus-ring block max-w-[min(534px,100%)] cursor-[inherit] truncate rounded-[4px] text-left text-[20px]/[24px] font-medium text-dc-text-strong hover:underline", onClick: onClick, children: title }), description && _jsx("div", { className: "mt-2 line-clamp-4 max-h-18 overflow-hidden text-[14px]/[18px] font-(--dc-weight-body) whitespace-break-spaces wrap-break-word", children: _jsx(MarkdownInline, { type: "event", children: description }) }), state === 'live' && speakerCount > 0 && _jsx(EventCardSpeakers, { users: speakers, count: speakerCount }), _jsx(EventCardLine, {}), !readOnly && locationType === 'stage' && ageNotice && (_jsxs(_Fragment, { children: [_jsxs("div", { className: "mt-4 flex items-center gap-1 text-[14px]/[18px] font-medium", onClick: (event) => event.stopPropagation(), children: [_jsx(Icon, { name: ageNotice === 'teen' ? 'circle-information' : 'warning', size: 20, className: "shrink-0" }), ageNotice === 'teen' ? (_jsxs("span", { children: ["You are in the teen age group and cannot use the mic or camera in Stages. ", _jsx("a", { className: "text-dc-text-link hover:underline", href: "https://support.discord.com/hc/en-us/articles/30326565624343", target: "_blank", rel: "noreferrer", children: "Learn more" })] })) : (_jsxs("span", { children: ["You must confirm you\u2019re an adult to speak on Stages. ", _jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer text-dc-text-link hover:underline", onClick: () => actions.onSelect?.('confirm-age'), children: "Confirm age" })] }))] }), _jsx("hr", { className: "my-4 box-content h-px border-0 border-t border-dc-border-subtle" })] })), _jsxs("div", { className: "flex items-center justify-between overflow-hidden", children: [_jsx(EventCardLocation, { name: location, type: locationType, private: isPrivate, editable: actions.editable, locked: actions.locked, visiting: actions.visiting, onClick: () => actions.onSelect?.('location') }), !readOnly && (_jsxs("div", { className: "flex shrink-0 flex-wrap gap-2", children: [_jsx(Button, { variant: "secondary", size: "sm", icon: "more-horizontal", label: "Edit", onClick: () => actions.onSelect?.('edit') }), _jsx(EventCardActions, { state: state, locationType: locationType, ...actions })] }))] }), hasDates && _jsx(EventCardLine, {})] }), hasDates && _jsx(EventCardSeries, { scrollable: true, expandable: expandable, occurrences: occurrences, onSelect: onSelectOccurrence, onMore: onMoreOccurrence, onExpand: onExpand })] }));
}
function interestLabel(count) {
    return count === 1 ? '1 person is interested' : `${count.toLocaleString('en-US')} people are interested`;
}
export function EventCardInterested({ count }) {
    return _jsx(_Fragment, { children: interestLabel(count) });
}
function EventCardLine() {
    return _jsx("hr", { className: "-mx-4 mt-4 mb-3 h-px border-0 bg-dc-border-subtle" });
}
function EventCardLocation({ name, type, private: isPrivate, editable, locked, visiting, onClick }) {
    const external = type === 'external';
    const disabled = !external && locked;
    const icon = (isPrivate ? LOCKED_ICONS : LOCATION_ICONS)[type];
    const canOpen = !external && !disabled;
    const Box = canOpen ? 'button' : 'div';
    const showPrivacy = !external && isPrivate && editable && !locked;
    return (_jsx(Tooltip, { label: disabled && visiting ? 'Missing permission to connect.' : null, children: _jsxs(Box, { ...(canOpen && { type: 'button' }), onClick: external ? (event) => event.stopPropagation() : canOpen ? onClick : undefined, className: cn('flex min-w-0 items-center overflow-hidden text-left text-[14px]/[18px]', external ? 'cursor-auto select-text' : disabled ? visiting && 'cursor-not-allowed' : 'dc-focus-ring cursor-pointer rounded-[4px] hover:text-dc-interactive-text-active hover:underline'), children: [_jsx(Tooltip, { label: showPrivacy ? 'Only members who can view this channel can see this event.' : null, children: _jsx(Icon, { name: icon, size: 20, className: "mr-1 shrink-0" }) }), _jsx("span", { children: external ? _jsx(MarkdownInline, { type: "event", children: name }) : name })] }) }));
}
function EventCardSpeakers({ users, count }) {
    const shown = users.slice(0, MAX_SPEAKERS);
    const remaining = count - shown.length;
    return (_jsxs("div", { className: "mt-4 grid grid-cols-3 gap-2", children: [shown.map(({ name, avatar }) => _jsx(EventCardSpeaker, { name: name, children: _jsx(Avatar, { src: avatar, size: 20 }) }, name)), remaining > 0 && _jsx(EventCardSpeaker, { name: remaining === 1 ? '+1 Speaker' : `+${remaining} Speakers`, children: _jsx("span", { className: "flex size-5 items-center justify-center rounded-full bg-dc-background-base-lowest", children: _jsx(Icon, { name: "microphone", size: 12 }) }) })] }));
}
function EventCardSpeaker({ name, children }) {
    return _jsxs("div", { className: "flex min-w-0 items-center gap-2 text-[14px]/[18px]", children: [children, _jsx("span", { className: "max-w-30 truncate", children: name })] });
}
