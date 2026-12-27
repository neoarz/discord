'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
import compactMask from '../assets/voice-avatar-mask.js';
const SIZES = {
    16: { overlap: 3, icon: 10, more: 'px-1 text-[10px]' },
    24: { overlap: 6, icon: 15, more: 'px-2 text-[12px]' },
    32: { overlap: 8, icon: 20, more: 'px-2 text-[12px]' },
    56: { overlap: 14, icon: 35, more: 'px-2 text-[24px]' },
};
const CUTOUT = 'radial-gradient(circle at 120.8333% 50%, transparent calc(54.1667cqw - 0.25px), #000 calc(54.1667cqw + 0.25px))';
export function AvatarPile({ users, count, countColor, max = 10, look = 'default', showNames, size = 24, overlay, onSelect, showVoiceIcon, className, ...props }) {
    const { overlap, icon, more: moreClass } = SIZES[size];
    const compact = look === 'compact';
    const shown = users.slice(0, Math.max(0, users.length === max ? max : max - 1));
    const overflow = users.length - shown.length;
    const more = countColor && overflow > 99 ? '>99' : moreLabel(users.length, shown.length, max, count);
    return (_jsxs("div", { className: cn('flex items-center font-dc', className), ...props, children: [showVoiceIcon && _jsx(Icon, { name: "voice-normal", size: 20, className: "mr-1.5 -ml-0.5 shrink-0 text-dc-text-muted" }), shown.map((user, index) => {
                const isLast = index === shown.length - 1 && !more;
                const circle = 'flex aspect-square w-full items-center justify-center rounded-full';
                const mask = isLast ? undefined : compact ? `url("${compactMask}") 0 0 / 100% 100% no-repeat` : CUTOUT;
                const frame = {
                    className: cn('@container-[size] flex items-center', isLast ? 'shrink-0' : 'min-w-0'),
                    style: { width: size, height: size, marginRight: isLast ? 0 : compact ? -4 : -overlap },
                };
                if (user === 'empty')
                    return _jsx("span", { ...frame, children: _jsx("span", { className: cn(circle, overlay ? 'bg-dc-background-scrim' : 'bg-dc-background-mod-muted'), style: { mask } }) }, index);
                if (user === 'unknown')
                    return _jsx("span", { ...frame, children: _jsx("span", { className: cn(circle, 'bg-black/52'), style: { mask }, children: _jsx(Icon, { name: "user", size: icon }) }) }, index);
                const picture = _jsx("img", { className: "aspect-square w-full rounded-full", style: { mask }, src: user.avatar, alt: user.name });
                return (_jsx(Tooltip, { label: showNames ? user.name : undefined, children: onSelect ? _jsx("button", { type: "button", ...frame, className: cn(frame.className, 'dc-focus-ring cursor-pointer rounded-full'), onClick: () => onSelect(user), children: picture }) : _jsx("span", { ...frame, children: picture }) }, user.name));
            }), more && (_jsx("span", { className: cn('flex shrink-0 items-center justify-center rounded-full', compact ? 'relative h-5 bg-dc-primary-500 pr-2 pl-1.5 text-[12px]/[20px] font-bold text-dc-primary-300' : ['bg-dc-background-base-lowest leading-none font-semibold text-dc-text', countColor === 'subtle' && 'text-dc-text-subtle', countColor === 'muted' && 'text-dc-text-muted', overlay && 'bg-dc-background-scrim text-dc-text-overlay-light', moreClass]), style: compact ? undefined : { height: size, minWidth: size }, children: more }))] }));
}
function moreLabel(userCount, shownCount, max, count) {
    if (max <= 0) {
        const total = Math.max(userCount, count ?? 0);
        return total ? `+${Math.min(total, 99)}` : undefined;
    }
    if (count === undefined)
        return userCount > shownCount ? `+${Math.min(userCount - shownCount, 99)}` : undefined;
    if (count >= max)
        return `${max}+`;
    return count > userCount ? `+${count - userCount}` : undefined;
}
