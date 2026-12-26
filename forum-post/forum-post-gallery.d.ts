import type { ForumPostProps } from '../forum-post/index.js';
export declare function ForumPostGallery({ title, user, content, time, state, messageCount, unread, unreadCount, isNew, pinned, tags, filteredTags, images, type, mediaType, spoiler, sensitive, reaction, typingUsers, selected }: Omit<ForumPostProps, 'new'> & {
    isNew: boolean | undefined;
}): import("react").JSX.Element;
