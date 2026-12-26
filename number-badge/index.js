'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
export function shorten(count) {
    return count < 1000 ? `${count}` : `${Math.min(Math.floor(count / 1000), 9)}K+`;
}
function badgeWidth(count) {
    if (count < 10)
        return 16;
    return count < 100 ? 22 : 30;
}
export function NumberBadge({ count, className, style, ...props }) {
    return (_jsx("span", { className: cn('flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-dc-badge-notification-background text-center font-dc text-[12px]/[16px] font-semibold text-white', className), style: { width: badgeWidth(count), ...style }, ...props, children: shorten(count) }));
}
/** A red circle of the same size with an icon in place of the number. Change its color with a class, such as `bg-dc-status-positive-background`. */
export function NumberBadgeIcon({ icon, className, ...props }) {
    return (_jsx("span", { className: cn('flex size-4 shrink-0 items-center justify-center rounded-full bg-dc-badge-notification-background text-white', className), ...props, children: _jsx(Icon, { name: icon, size: 12 }) }));
}
