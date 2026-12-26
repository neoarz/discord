import type { User } from '../avatar/index.js';
import { type ForumTagData } from '../forum-tag/index.js';
import { type Reaction } from '../reactions/index.js';
export interface ForumPostTagsProps {
    /** The first three are drawn. The others are in the tooltip of a `+2` at the end. */
    tags: readonly ForumTagData[];
    /** Draws a round pin before the tags. */
    pinned?: boolean;
    /** Names of the tags the forum is filtered by. They get a darker background. */
    filteredTags?: readonly string[];
    /** Gives the tags a solid background and a shadow, for a place on top of a picture. */
    raised?: boolean;
    /** Classes for the row around the tags. */
    className?: string;
}
export declare function ForumPostTags({ tags, pinned, filteredTags, raised, className }: ForumPostTagsProps): import("react").JSX.Element | null;
export interface ForumPostMessageCountProps {
    /** A number, or a text such as `50+` when Discord stops counting. */
    count: number | string;
    /** The new messages, in blue after the count. A number from 25 on becomes `25+`. */
    unreadCount?: number | string;
    /** Width of the chat icon in pixels. */
    iconSize: number;
    /** Dims the icon and the number, when nothing is new. */
    muted?: boolean;
}
export declare function ForumPostMessageCount({ count, unreadCount, iconSize, muted }: ForumPostMessageCountProps): import("react").JSX.Element;
export declare function ForumPostTyping({ users, selected, className }: {
    users: readonly User[];
    selected?: boolean;
    className?: string;
}): import("react").JSX.Element;
export declare function ForumPostReaction({ reaction }: {
    reaction: Reaction;
}): import("react").JSX.Element;
export declare function ForumPostCover({ spoiler, sensitive }: {
    spoiler?: boolean;
    sensitive?: boolean | 'age';
}): import("react").JSX.Element | null;
