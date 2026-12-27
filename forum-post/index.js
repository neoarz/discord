'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Badge } from '../badge/index.js';
import { Markdown } from '../markdown/index.js';
import { ForumPostGallery } from './forum-post-gallery.js';
import { ForumPostCover, ForumPostMessageCount, ForumPostReaction, ForumPostTags, ForumPostTyping } from './forum-post-parts.js';
export { ForumPostTags } from './forum-post-parts.js';
const NOTICES = { blocked: 'Post contains a blocked message', ignored: 'Post contains an ignored message' };
export function ForumPost({ layout = 'list', selected, hovered, onOpen, className, onClick, title, user, content, time, state, messageCount, unread, unreadCount, new: isNew, pinned, tags = [], images = [], mediaType, spoiler, sensitive, reaction, typingUsers = [], type, ...props }) {
    function open(event) {
        onClick?.(event);
        if (event.target instanceof Element && !event.target.closest('button:not([data-discord-open])'))
            onOpen?.();
    }
    const isGallery = layout === 'gallery';
    return (_jsxs("article", { "data-discord-hovered": hovered || undefined, className: cn('relative flex w-full cursor-pointer items-start overflow-hidden rounded-[12px] border border-dc-border-subtle bg-dc-background-base-low font-dc text-[14px]/[18px] text-dc-text transition-[box-shadow,background-color,border-color] duration-200 ease-out has-[[data-discord-open]:focus-visible]:outline-2 has-[[data-discord-open]:focus-visible]:outline-dc-border-focus', isGallery ? '@container flex-col' : 'px-2.5 py-3', !selected && 'active:bg-dc-interactive-background-active active:shadow-[var(--dc-shadow-border),var(--dc-shadow-high)]', !selected && (isGallery
            ? 'dc-hover:not-active:border-dc-interactive-background-hover dc-hover:not-active:bg-dc-interactive-background-hover dc-hover:shadow-[var(--dc-shadow-border),var(--dc-shadow-high)] active:border-dc-interactive-background-active'
            : 'dc-hover:border-dc-border-strong dc-hover:not-active:bg-dc-background-surface-high dc-hover:not-active:shadow-dc-low'), selected && (isGallery ? 'border-dc-interactive-background-selected bg-dc-interactive-background-selected' : 'border-dc-border-strong bg-dc-background-surface-higher shadow-dc-low'), className), onClick: open, ...props, children: [_jsx("button", { type: "button", "data-discord-open": "", "aria-label": `Post ${title}, ${messageCount} ${messageCount === 1 ? 'message' : 'messages'}`, className: "absolute size-0 outline-none" }), isGallery ? (_jsx(ForumPostGallery, { title, user, content, time, state, messageCount, unread, unreadCount, isNew, pinned, tags, images, mediaType, spoiler, sensitive, reaction, typingUsers, type, selected })) : (_jsxs(_Fragment, { children: [_jsxs("div", { className: "min-w-0 flex-1", children: [_jsxs("div", { className: "flex min-w-0 flex-col items-start pb-2", children: [_jsx(ForumPostTags, { tags: tags, pinned: pinned }), _jsx(ForumPostTitle, { title: title, new: isNew, unread: unread }, title), _jsxs("div", { className: cn('flex max-h-[18px] w-full min-w-0 overflow-hidden text-dc-text-muted', unread && 'text-dc-text'), children: [state !== 'blocked' && (_jsxs("span", { className: "shrink-0 font-semibold text-dc-text", children: [_jsx("span", { className: unread ? 'text-dc-text-strong' : 'text-dc-text-muted', children: user.name }), (content || state) && ':'] })), _jsx("div", { inert: true, className: cn('ml-1 truncate font-medium', state && state !== 'deleted' && 'ml-0 text-dc-text-muted italic'), children: state === 'deleted' ? 'Original message was deleted' : state ? NOTICES[state] : content && _jsx(Markdown, { type: "reply", className: "truncate [&_.dc-emoji]:h-[18px]", children: content }) })] })] }), _jsxs("div", { className: "flex h-5 items-center gap-2", children: [reaction && _jsx(ForumPostReaction, { reaction: reaction }), _jsx(ForumPostMessageCount, { count: messageCount, unreadCount: unreadCount, iconSize: 14 }), _jsx("span", { className: "text-[16px] text-dc-border-subtle", children: "\u2022" }), typingUsers.length > 0 ? _jsx(ForumPostTyping, { users: typingUsers, selected: selected }) : _jsx("span", { children: time })] })] }), images[0] && state !== 'blocked' && (_jsxs("div", { className: "relative ml-3 size-18 shrink-0 overflow-hidden rounded-[8px]", children: [sensitive === 'age' ? _jsx("span", { role: "img", "aria-label": "Obscured content", className: "block size-full bg-dc-background-mod-strong" }) : _jsx("img", { className: cn('size-full object-cover', (spoiler || sensitive) && 'blur-[20px]'), src: images[0], alt: "" }), _jsx(ForumPostCover, { spoiler: spoiler, sensitive: sensitive })] }))] }))] }));
}
/** Two lines of 24 pixels, with room for a badge that stands a little lower. */
const TWO_LINES_HEIGHT = 60;
/** The badge follows the last word. When two lines are too few for both, it moves to the right. */
function ForumPostTitle({ title, new: isNew, unread }) {
    const text = useRef(null);
    const [isTooLong, setIsTooLong] = useState(false);
    useLayoutEffect(() => {
        if (isNew && text.current)
            setIsTooLong(text.current.scrollHeight > TWO_LINES_HEIGHT);
    }, [isNew]);
    return (_jsxs("h3", { className: cn('mr-2 mb-1.5 flex items-start self-stretch text-[20px]/[24px] font-semibold text-dc-text-muted', unread && 'text-dc-text-strong'), children: [_jsxs("span", { ref: text, className: "line-clamp-2 min-w-0 wrap-break-word", children: [title, isNew && !isTooLong && _jsx("span", { className: "pl-2", children: _jsx(Badge, { variant: "primary", className: "-top-0.5 align-middle", children: "New" }) })] }), isNew && isTooLong && _jsx(Badge, { variant: "primary", className: "top-0.5 mt-1 shrink-0 self-start", children: "New" })] }));
}
