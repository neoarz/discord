'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { NitroTooltipContent } from '../nitro-tooltip/index.js';
import { Tooltip } from '../tooltip/index.js';
const ROW = 'my-px flex w-fit flex-wrap items-center gap-0.5 font-dc text-[14px]/[18px] text-dc-text';
const BOX = "relative isolate px-[3px] py-px before:absolute before:-inset-px before:-z-1 before:rounded-[8px] before:border before:border-dc-border-muted before:bg-dc-background-mod-subtle before:[transition:background-color_100ms_ease-in-out,right_150ms_ease-in-out] before:content-[''] dc-hover:before:bg-dc-background-mod-strong group-data-themed/profile:group-data-[discord-theme=light]/profile:before:bg-dc-opacity-white-24 group-data-themed/profile:group-data-[discord-theme=light]/profile:dc-hover:before:bg-dc-opacity-white-40";
const UNREAD_CUTOUT = 'before:mask-[radial-gradient(circle_at_calc(100%-3px)_3px,transparent_5px,#000_0)]';
const MORE = 'flex h-5 min-w-5 items-center justify-center px-0.5';
export function BadgeList({ badges, count = badges.length, framed = true, editable, unread, hovered, onSelect, onEdit, onViewAll, className, ...props }) {
    const hiddenCount = count - badges.length;
    const moreLabel = `${hiddenCount} more ${hiddenCount === 1 ? 'badge' : 'badges'}`;
    if (badges.length === 0 && !editable)
        return null;
    const dot = unread && _jsx("span", { className: cn('pointer-events-none absolute -top-px -right-px size-1.5 rounded-full bg-dc-badge-primary-background transition-[right] duration-150 ease-in-out', editable && badges.length > 0 && hiddenCount === 0 && 'group-dc-hover/badges:-right-4') });
    if (badges.length === 0) {
        return (_jsxs("div", { className: cn(ROW, BOX, unread && UNREAD_CUTOUT, className), ...props, children: [dot, _jsxs("button", { type: "button", "aria-label": unread ? 'Badges, new' : undefined, className: "dc-focus-ring flex h-5 cursor-pointer items-center gap-0.5 rounded-[4px] px-0.5", onClick: onEdit, children: [_jsx(Icon, { name: "plus-small", size: 16 }), "Badges"] })] }));
    }
    return (_jsxs("div", { role: "group", "aria-label": unread ? 'User Badges, new' : 'User Badges', "data-discord-hovered": hovered || undefined, className: cn('group/badges', ROW, framed && BOX, editable && 'relative cursor-pointer', editable && hiddenCount === 0 && 'dc-hover:before:-right-4', unread && UNREAD_CUTOUT, className), ...props, children: [badges.map((badge) => (_jsx(Tooltip, { label: _jsx(NitroTooltipContent, { title: badge.label, ...badge }), delay: 300, className: "max-w-none p-0", children: _jsx("button", { type: "button", "aria-label": badge.label, onClick: () => (editable ? onEdit?.() : onSelect?.(badge)), className: "dc-focus-ring size-5 cursor-pointer rounded-[4px] active:opacity-80", children: _jsx("img", { className: "dc-picture size-5 object-cover before:rounded-full before:bg-dc-user-profile-border", src: badge.image, alt: " " }) }) }, badge.label))), hiddenCount > 0 && editable && _jsxs("span", { "aria-label": moreLabel, className: cn(MORE, 'group-dc-hover/badges:opacity-0'), children: ["+", hiddenCount] }), hiddenCount > 0 && !editable && _jsxs("button", { type: "button", "aria-label": moreLabel, className: cn(MORE, 'dc-focus-ring cursor-pointer rounded-[4px]'), onClick: onViewAll, children: ["+", hiddenCount] }), editable && (_jsx(Tooltip, { label: "Customize your badges", children: _jsx("button", { type: "button", "aria-label": "Customize your badges", className: cn('dc-focus-ring absolute top-1/2 flex size-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[4px] opacity-0 group-dc-hover/badges:opacity-100', hiddenCount > 0 ? 'right-[3px]' : '-right-4 transition-opacity duration-100 ease-in-out'), onClick: onEdit, children: _jsx(Icon, { name: "pencil", size: 16 }) }) })), dot] }));
}
