'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { Emoji } from '../emoji/index.js';
import { Icon } from '../icon/index.js';
import { ServerBadge } from '../server-badge/index.js';
import { ServerIcon } from '../server-icon/index.js';
import { Tooltip } from '../tooltip/index.js';
export function EmojiPopout({ type = 'emoji', name, value, description, server, actionLabel, onAction, className }) {
    const label = type === 'emoji' ? `:${name}:` : name;
    const title = !server && label === ':pizza:' ? `${label} (without pineapple)` : label;
    return (_jsxs(EmojiPopoutPanel, { label: name, className: cn('min-w-72', type === 'emoji' && 'w-fit max-w-90', className), children: [_jsxs("div", { className: "p-4 select-text", children: [_jsxs("div", { className: "flex", children: [_jsx(Emoji, { value: value, className: cn('size-12 shrink-0', type === 'emoji' && 'mt-1') }), _jsxs("div", { className: "ml-2.5 flex min-w-0 flex-auto flex-col justify-center", children: [_jsx("strong", { className: "text-[16px]/[20px] font-semibold wrap-anywhere text-dc-text", children: title }), _jsx("span", { className: cn('text-[14px]/[18px]', type === 'emoji' && '[contain:inline-size]'), children: description })] })] }), actionLabel && _jsx(Button, { variant: "primary", size: "sm", fullWidth: true, className: "mt-4", onClick: onAction, children: actionLabel })] }), server && _jsx(Source, { type: type, server: server, actionLabel: actionLabel })] }));
}
export function EmojiPopoutPanel({ label, className, children }) {
    return (_jsx("section", { "aria-label": label, className: cn('w-72 overflow-hidden rounded-[8px] bg-dc-background-surface-highest/90 text-left text-dc-text shadow-[var(--dc-shadow-border),var(--dc-shadow-low)] backdrop-blur-[8px] dc-light:bg-dc-background-surface-high dc-light:shadow-[var(--dc-shadow-border),var(--dc-shadow-high)]', className), children: children }));
}
const MOST_IMAGES = 12;
function Source({ type, server, actionLabel }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const { name, iconUrl, joined, onlineCount, badge, more = [], onOpen, onJoin } = server;
    const images = joined ? [] : more.slice(0, MOST_IMAGES).map((image) => (typeof image === 'string' ? { name: undefined, value: image } : image));
    const icon = _jsx(ServerIcon, { name: name, src: iconUrl, size: 32, className: "rounded-[8px]" });
    return (_jsxs("div", { className: cn('bg-dc-background-base-lower p-4', type === 'emoji' && '[contain:inline-size]'), children: [_jsxs("p", { className: cn('mb-2 text-[14px]/[18px] text-dc-text-subtle', type === 'emoji' && 'font-medium'), children: [joined ? 'This' : 'Get this', " ", type, " ", joined ? 'is from' : 'from'] }), _jsxs("div", { className: "flex items-center", children: [onOpen ? _jsx("button", { type: "button", "aria-label": name, className: "dc-focus-ring shrink-0 cursor-pointer rounded-[8px]", onClick: onOpen, children: icon }) : icon, _jsxs("div", { className: "ml-2.5 min-w-0", children: [_jsxs("div", { className: "flex items-center", children: [badge && _jsx(ServerBadge, { type: badge, className: "mr-1 shrink-0" }), _jsx("strong", { className: "min-w-0 truncate text-[16px]/[20px] font-semibold text-dc-text-strong", children: onOpen ? _jsx("button", { type: "button", className: "dc-focus-ring max-w-full cursor-pointer truncate rounded-[4px] align-top", onClick: onOpen, children: name }) : name })] }), _jsx("span", { className: "flex items-center text-[12px]/[16px]", children: onlineCount === undefined ? 'Invite-only server' : (_jsxs(_Fragment, { children: [onlineCount.toLocaleString('en-US'), " Online", _jsx("span", { className: "mx-2 size-1 shrink-0 rounded-full bg-dc-background-mod-muted" }), actionLabel || joined ? 'Discoverable Server' : _jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline", onClick: onJoin, children: "Join Server" })] })) })] })] }), images.length > 0 && (_jsxs(_Fragment, { children: [_jsxs("button", { type: "button", "aria-expanded": isExpanded, className: "dc-focus-ring mt-2 flex cursor-pointer rounded-[4px] text-[12px]/[16px] text-dc-interactive-text transition-colors duration-125 hover:text-dc-interactive-text-active", onClick: () => setIsExpanded(!isExpanded), children: ["Show More ", type === 'emoji' ? 'Emoji' : 'Stickers', _jsx(Icon, { name: "chevron-small-down", size: 16, className: cn('relative left-1 transition-transform duration-100', !isExpanded && '-rotate-90') })] }), isExpanded && _jsx("div", { className: "mt-1 flex flex-wrap items-center", children: images.map(({ name: imageName, value }) => {
                            const image = _jsx("img", { className: "mx-0.5 my-1 h-8 min-w-8 basis-[calc(16.66667%-4px)] object-contain", src: value, alt: imageName ?? '' }, value);
                            return imageName ? _jsx(Tooltip, { label: type === 'emoji' ? `:${imageName}:` : imageName, children: image }, value) : image;
                        }) })] }))] }));
}
