'use client';
import { jsxs as _jsxs, jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { ServerIcon } from '../server-icon/index.js';
const CHANNEL_ICONS = {
    text: 'text',
    'text-nsfw': 'text-warning',
    'voice-nsfw': 'voice-warning',
    'announcements-nsfw': 'announcements-warning',
    'forum-nsfw': 'forum-warning',
    'media-nsfw': 'image-warning',
    guide: 'sign-post',
    browse: 'channel-list-magnifying-glass',
    'linked-roles': 'link',
    voice: 'voice-normal',
    stage: 'stage',
    announcements: 'announcements',
    forum: 'forum',
    media: 'image',
    thread: 'thread',
    post: 'chat',
    locked: 'lock',
    message: 'chat',
    app: 'apps',
    'app-nsfw': 'apps-warning',
    'text-spoiler': 'text-spoiler',
    'voice-spoiler': 'voice-normal-spoiler',
    'announcements-spoiler': 'announcements-spoiler',
    'forum-spoiler': 'forum-spoiler',
    'app-spoiler': 'apps-spoiler',
};
export const MENTION_CHANNEL_TYPES = Object.keys(CHANNEL_ICONS).filter(isChannelType);
function isChannelType(name) {
    return Object.hasOwn(CHANNEL_ICONS, name);
}
const SIGNS = { user: '@', role: '@', everyone: '@', command: '/' };
export function Mention({ type = 'user', name, unresolved, preview, color, channelType = 'text', message, server, gameIcon, className, style, onClick, onKeyDown, ...props }) {
    if (unresolved && (type === 'command' || type === 'role'))
        return _jsxs("span", { children: [SIGNS[type], name] });
    const icon = type === 'channel' ? CHANNEL_ICONS[channelType] : type === 'game' ? 'unknown-game' : type === 'attachment' ? 'attachment' : undefined;
    const interactive = !preview && (type !== 'everyone' || name === 'everyone');
    const isClickable = interactive && Boolean(onClick);
    const mentionStyle = { '--dc-role': color, ...style };
    const prefix = type === 'channel' || type === 'game' || type === 'attachment' || name.startsWith('<@') ? '' : SIGNS[type];
    const label = type === 'channel' && name.length > 32 ? Array.from(name).slice(0, 31).join('').replace(/[\s.]+$/, '') + '…' : name;
    return (_jsxs("span", { role: isClickable ? 'link' : undefined, tabIndex: isClickable ? 0 : -1, onClick: isClickable ? onClick : undefined, onKeyDown: (event) => {
            onKeyDown?.(event);
            if (!isClickable || event.defaultPrevented || (event.key !== 'Enter' && event.key !== ' '))
                return;
            event.preventDefault();
            event.currentTarget.click();
        }, className: cn('rounded-[3px] px-0.5 font-medium [unicode-bidi:plaintext]', interactive && 'dc-focus-ring cursor-pointer transition-colors duration-50 ease-out in-data-discord-mentioned:hover:underline', color ? 'bg-(--dc-role)/10 text-(--dc-role)' : 'bg-dc-mention-background text-dc-mention-foreground', interactive && (color ? 'hover:bg-(--dc-role)/30' : 'hover:bg-dc-background-brand hover:text-white'), className), style: mentionStyle, ...props, children: [server && _jsxs(_Fragment, { children: [_jsx(ServerIcon, { name: server.name, src: server.iconUrl, size: server.iconUrl ? 16 : 16.8, className: "mr-[3px] mb-[0.2rem] inline-block rounded-[4px] align-middle" }), server.name, _jsx(MentionArrow, {})] }), type === 'game' && gameIcon ? _jsx("img", { src: gameIcon, alt: "", className: "mr-1 mb-[0.2rem] inline size-[1em] rounded-[3px] align-middle" }) : icon && _jsxs("span", { className: "whitespace-nowrap", children: [_jsx(Icon, { name: icon, size: "1em", className: cn('mb-[0.2rem] inline align-middle', type === 'attachment' ? 'mr-[0.1rem]' : 'mr-1') }), '\u2060'] }), type === 'channel' && unresolved ? _jsx("em", { children: label }) : prefix + label, message && _jsxs(_Fragment, { children: [_jsx(MentionArrow, {}), _jsx(Icon, { name: "chat", size: "1em", className: "mr-1 mb-[0.2rem] inline align-middle" })] })] }));
}
function MentionArrow() {
    return _jsx(Icon, { name: "chevron-small-right", size: ".5em", className: "mr-0.5 mb-px ml-1 inline align-middle" });
}
