'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { AvatarPile } from '../avatar-pile/index.js';
import { Icon } from '../icon/index.js';
const TYPES = {
    mentions: 'bg-dc-background-feedback-notification text-dc-badge-primary-text',
    unread: 'text-dc-interactive-text',
    voice: 'bg-dc-notice-background-positive text-dc-notice-text-positive',
};
/** Floats over its nearest `relative` parent. */
export function UnreadBar({ type = 'unread', side = 'top', count = 1, users = [], className, ...props }) {
    const labels = { mentions: `${count.toLocaleString('en-US')} New ${count === 1 ? 'Mention' : 'Mentions'}`, unread: 'New Unreads', voice: `${count} in Voice` };
    const icons = { mentions: undefined, unread: side === 'top' ? 'chevron-small-up' : 'chevron-small-down', voice: 'voice-normal' };
    const icon = icons[type];
    return (_jsx("div", { className: cn('pointer-events-none absolute inset-x-0 z-2 flex justify-center overflow-hidden', side === 'top' ? 'top-2 pb-9' : 'bottom-2 pt-4'), children: _jsxs("button", { type: "button", className: cn('dc-focus-ring pointer-events-auto mb-2 flex cursor-pointer items-center rounded-[20px] border border-dc-border-normal bg-dc-background-surface-highest px-2 py-1 font-dc text-[12px]/[16px] font-semibold uppercase shadow-dc-high', TYPES[type], className), ...props, children: [icon && _jsx(Icon, { name: icon, size: 14, className: "mr-1" }), labels[type], type === 'voice' && users.length > 0 && _jsx(AvatarPile, { look: "compact", className: "ml-1", size: 16, max: 4, users: users.slice(0, 4) })] }) }));
}
