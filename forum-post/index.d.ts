import { type ComponentProps } from 'react';
import type { User } from '../avatar/index.js';
import type { ForumTagData } from '../forum-tag/index.js';
import type { Reaction } from '../reactions/index.js';
export { ForumPostTags, type ForumPostTagsProps } from './forum-post-parts.js';
export interface ForumPostProps extends Omit<ComponentProps<'article'>, 'title' | 'content' | 'children'> {
    /** The large line. It is cut off after two lines in the list, and after one in a gallery. */
    title: string;
    /** Who wrote the post. Only the name is shown. */
    user: User;
    /** The first message, in Discord Markdown. The list shows one line of it. A gallery shows it only when there is no picture. */
    content?: string;
    /** When it was posted, as you want it written, such as `4h ago`. */
    time: string;
    /** Replaces the first message with a line that says why it is not shown. */
    state?: 'blocked' | 'ignored' | 'deleted';
    /** The number beside the chat icon, or a text such as `50+` when Discord stops counting. */
    messageCount: number | string;
    /** Makes the title and text brighter. */
    unread?: boolean;
    /** The new messages, in blue after `messageCount`. A number from 25 on becomes `25+`. A text such as `1+` stays as it is. */
    unreadCount?: number | string;
    /** Draws the New badge, for a post you have not opened. */
    new?: boolean;
    /** Draws a round pin before the tags. */
    pinned?: boolean;
    /** The first three are drawn. The others are in the tooltip of a `+2` at the end. */
    tags?: readonly ForumTagData[];
    /** Names of the tags the forum is filtered by. They get a darker background. */
    filteredTags?: readonly string[];
    /** URLs of pictures. The list shows the first one, and a gallery up to four with the number of the others. */
    images?: readonly string[];
    /** Draws a play or GIF sign on the pictures of a gallery. `image` draws none. */
    mediaType?: 'image' | 'video' | 'gif';
    /** Blurs the pictures and draws an eye over them. */
    spoiler?: boolean;
    /** Blurs the pictures and draws a warning sign over them, for something Discord finds sensitive. `age` hides the picture of the list behind a gray box, for someone who has not confirmed their age. */
    sensitive?: boolean | 'age';
    /** The emoji used most. Without a `count` it is the one the forum suggests. */
    reaction?: Reaction;
    /** People who are typing, with moving dots. In the list they take the place of `time`. */
    typingUsers?: readonly User[];
    /** A wide row, or a card for a grid. */
    layout?: 'list' | 'gallery';
    /** The shape of the pictures in a gallery: 3:2 for `forum`, 16:9 for `media`. */
    type?: 'forum' | 'media';
    /** Draws the post as open beside the list. */
    selected?: boolean;
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
    /** Called by a click anywhere on the post, except on its reaction. */
    onOpen?: () => void;
}
export declare function ForumPost({ layout, selected, hovered, onOpen, className, onClick, title, user, content, time, state, messageCount, unread, unreadCount, new: isNew, pinned, tags, filteredTags, images, mediaType, spoiler, sensitive, reaction, typingUsers, type, ...props }: ForumPostProps): import("react").JSX.Element;
