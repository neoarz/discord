'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Emoji } from '../emoji/index.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
const SIZES = {
    xs: { text: 'text-[12px]/[16px]', icon: 12, emoji: 'size-3.5', activity: 'min-w-3' },
    sm: { text: 'text-[14px]/[18px]', icon: 14, emoji: 'size-4', activity: 'min-w-3.5' },
};
export function ActivityLine({ activity, activityIcon = 'game-controller', activityTooltip, activityCount = 1, text, emoji, quest, size = 'xs', className, ...props }) {
    const { text: textClass, icon, emoji: emojiClass, activity: activityClass } = SIZES[size];
    const isIconOnly = size === 'xs' && Boolean(text);
    const showActivity = activity && (!isIconOnly || activityIcon !== null);
    const tooltip = activityTooltip ?? (isIconOnly ? activity : undefined);
    const statusEmoji = emoji && _jsx(Emoji, { value: emoji, className: cn('shrink-0', emojiClass) });
    const showCount = activityIcon !== null && activityCount > 1;
    return (_jsxs("div", { className: cn('flex min-w-0 items-center gap-1 font-dc font-medium', textClass, className), ...props, children: [showActivity && (_jsx(Tooltip, { label: tooltip, children: _jsxs("span", { className: cn('flex max-w-full items-center gap-1 overflow-hidden', showCount ? 'shrink-0' : activityClass, isIconOnly && 'gap-px'), children: [activityIcon && _jsx(Icon, { name: activityIcon, size: icon, className: "shrink-0 text-dc-avatar-status-online" }), isIconOnly ? _jsx("span", { className: "sr-only", children: tooltip }) : _jsx("span", { className: "truncate", children: activity }), showCount && _jsxs("span", { className: cn('shrink-0', text && 'text-dc-status-positive'), children: ["+", activityCount - 1] })] }) })), showActivity && (text || emoji) && _jsx("span", { "aria-hidden": true, className: "shrink-0 font-normal", children: "\u2022" }), (text || emoji) && (_jsxs("span", { className: "flex min-w-0 items-center gap-1", children: [statusEmoji, text && _jsx(Tooltip, { label: _jsxs("span", { className: "flex items-center gap-1", children: [statusEmoji, text] }), ariaHidden: true, whenTruncated: true, delay: 150, children: _jsx("span", { className: "truncate", children: text }) })] })), quest && _jsx(Icon, { name: "quests", size: 14, className: "shrink-0 text-dc-brand-345" })] }));
}
