'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { AvatarPile } from '../avatar-pile/index.js';
import { ForumTag, ForumTagOverflow } from '../forum-tag/index.js';
import { Icon } from '../icon/index.js';
import { Reactions } from '../reactions/index.js';
import { Tooltip } from '../tooltip/index.js';
import { TypingIndicatorText } from '../typing-indicator/index.js';
const SHOWN_TAGS = 3;
const MAX_UNREAD = 25;
const MAX_TYPING = 5;
const TYPING_DOTS = ['-1.2s', '-1.05s', '-0.9s'];
export function ForumPostTags({ tags, pinned, raised, className }) {
    const hiddenTags = tags.slice(SHOWN_TAGS);
    if (tags.length === 0 && !pinned)
        return null;
    return (_jsxs("div", { className: cn('mb-2 inline-flex h-6 items-center gap-2', className), children: [pinned && (_jsx(Tooltip, { label: "Pinned", children: _jsx("span", { className: "inline-flex size-[22px] shrink-0 items-center justify-center rounded-full bg-dc-brand-500 text-white", children: _jsx(Icon, { name: "pin", size: 16 }) }) })), tags.slice(0, SHOWN_TAGS).map((tag) => (_jsx(ForumTag, { ...tag, size: "sm", className: cn(raised && 'bg-dc-background-surface-high shadow-dc-low') }, tag.name))), hiddenTags.length > 0 && _jsx(ForumTagOverflow, { tags: hiddenTags })] }));
}
export function ForumPostMessageCount({ count, unreadCount, iconSize, muted }) {
    const unreadLabel = typeof unreadCount === 'number' && unreadCount >= MAX_UNREAD ? `${MAX_UNREAD}+` : unreadCount;
    return (_jsxs("span", { className: "flex h-[18px] box-content items-center pt-px text-[14px]/[18px]", children: [_jsx(Icon, { name: "chat", size: iconSize, className: cn('mt-px mr-1 shrink-0 text-dc-text', muted && 'text-dc-icon-muted') }), _jsx("span", { className: cn('font-medium text-dc-text', muted && 'text-dc-interactive-text'), children: count }), !!unreadLabel && _jsxs("span", { className: "ml-1 font-semibold whitespace-nowrap text-dc-text-brand", children: ["(", unreadLabel, " New)"] })] }));
}
export function ForumPostTyping({ users, selected, className }) {
    return (_jsxs("span", { className: "flex min-w-0 items-center", children: [_jsx(AvatarPile, { users: users.length > MAX_TYPING ? users.slice(0, MAX_TYPING - 1) : users, size: 16, max: MAX_TYPING }), _jsx("span", { className: cn('ml-1 box-content flex h-4 w-6 shrink-0 items-center justify-center gap-px rounded-[12px] border-3 border-dc-background-base-low bg-dc-background-base-lowest text-dc-text', selected ? 'border-dc-interactive-background-selected' : 'in-[article:active]:border-dc-interactive-background-active', className), children: TYPING_DOTS.map((animationDelay) => _jsx("span", { className: "size-1 animate-dc-typing rounded-full bg-current", style: { animationDelay } }, animationDelay)) }), _jsx("span", { className: "ml-1 truncate text-[12px]/[16px] font-medium text-dc-text-subtle [&_strong]:font-bold [&_strong]:text-inherit", children: _jsx(TypingIndicatorText, { userNames: users.map(({ name }) => name) }) })] }));
}
export function ForumPostReaction({ reaction, className }) {
    return _jsx("span", { className: "shrink-0", children: _jsx(Reactions, { reactions: [reaction], showAddButton: false, className: className }) });
}
export function ForumPostCover({ spoiler, sensitive }) {
    if (!spoiler && !sensitive)
        return null;
    return _jsx(Icon, { name: sensitive ? 'image-warning' : 'eye', size: 24, className: cn('absolute top-1/2 left-1/2 -translate-1/2 text-dc-opacity-black-60', sensitive && 'text-white') });
}
