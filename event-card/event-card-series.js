'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { TextButton } from '../text-button/index.js';
import { EventCardStatus } from './event-card-status.js';
export function EventCardSeries({ occurrences, scrollable, expandable = true, onSelect, onMore, onExpand }) {
    return (_jsxs("div", { className: "flex flex-col px-3 pt-1 pb-3 font-dc", children: [_jsx("h3", { className: "mb-2 ml-1 text-[14px]/[18px] font-medium text-dc-text-strong", children: "Events in series" }), _jsxs("div", { className: cn('flex flex-col', scrollable && 'dc-scrollbar-thin -m-1 h-[148px] overflow-y-auto p-1'), children: [occurrences.map((occurrence) => {
                        const isCanceled = occurrence.state === 'canceled';
                        return (_jsxs("div", { onClick: (event) => event.stopPropagation(), className: cn('relative flex items-center justify-between rounded-[4px] px-1 py-0.5', occurrence.selected ? 'bg-dc-background-mod-normal' : !isCanceled && 'hover:bg-dc-background-mod-subtle'), children: [_jsx("button", { type: "button", "aria-label": isCanceled ? `${occurrence.time}, Canceled` : occurrence.time, "aria-disabled": isCanceled, className: "dc-focus-ring absolute inset-0 cursor-pointer rounded-[4px] aria-disabled:cursor-default", onClick: () => !isCanceled && onSelect?.(occurrence) }), _jsx(EventCardStatus, { time: occurrence.time, state: occurrence.state, className: "flex-1" }), isCanceled && _jsx("span", { className: "mr-2 self-start text-[14px]/[18px] font-semibold text-dc-text-feedback-critical", children: "Canceled" }), _jsx(Button, { size: "sm", icon: "more-horizontal", label: `More options, ${occurrence.time}`, onClick: () => onMore?.(occurrence) })] }, occurrence.time));
                    }), expandable && _jsx("div", { className: "flex justify-center pt-2", children: _jsx(TextButton, { onClick: onExpand, children: "View future events" }) })] })] }));
}
