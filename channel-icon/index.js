'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
const ICONS = {
    text: { basic: 'text', private: 'text-lock', spoiler: 'text-spoiler', ageRestricted: 'text-warning' },
    voice: { basic: 'voice-normal', private: 'voice-lock', spoiler: 'voice-normal-spoiler', ageRestricted: 'voice-warning' },
    'voice-video': { basic: 'video', private: 'video-lock', spoiler: 'voice-normal-spoiler', ageRestricted: 'voice-warning' },
    'screen-share': { basic: 'screen-arrow', spoiler: 'voice-normal-spoiler', ageRestricted: 'voice-warning' },
    announcements: { basic: 'announcements', private: 'announcements-lock', spoiler: 'announcements-spoiler', ageRestricted: 'announcements-warning' },
    stage: { basic: 'stage', private: 'stage-lock' },
    forum: { basic: 'forum', private: 'forum-lock', spoiler: 'forum-spoiler', ageRestricted: 'forum-warning' },
    media: { basic: 'image', private: 'image-lock', spoiler: 'forum-spoiler', ageRestricted: 'image-warning' },
    'game-invites': { basic: 'experimental-lfg', private: 'experimental-lfg-lock', spoiler: 'forum-spoiler', ageRestricted: 'forum-warning' },
    app: { basic: 'apps', private: 'apps-lock', spoiler: 'apps-spoiler', ageRestricted: 'apps-warning' },
    thread: { basic: 'thread', private: 'thread-lock', ageRestricted: 'thread-warning' },
    'media-thread': { basic: 'clips' },
    post: { basic: 'chat', ageRestricted: 'thread-warning' },
    rules: { basic: 'book-check' },
    reports: { basic: 'flag' },
    linked: { basic: 'text-controller' },
    store: { basic: 'tag' },
    directory: { basic: 'hub' },
    category: { basic: 'folder' },
    guide: { basic: 'sign-post' },
    browse: { basic: 'channel-list-magnifying-glass' },
    'direct-message': { basic: 'at' },
};
const JOINABLE = new Set(['voice', 'voice-video', 'stage']);
export const CHANNEL_TYPES = Object.keys(ICONS).filter(isChannelType);
function isChannelType(name) {
    return Object.hasOwn(ICONS, name);
}
export function ChannelIcon({ type = 'text', private: isPrivate, spoiler, ageRestricted, locked, size = 20, className, ...props }) {
    const icons = ICONS[type];
    const isPrivateThread = type === 'thread' && isPrivate;
    const name = (!isPrivateThread && ageRestricted && icons.ageRestricted) || (spoiler && icons.spoiler) || (locked && JOINABLE.has(type) && 'lock') || (isPrivate && icons.private) || icons.basic;
    return _jsx(Icon, { name: name, size: size, className: cn('shrink-0 text-dc-channel-icon', className), ...props });
}
