import { type ReactNode } from 'react';
export { EMOJI_SECTIONS } from './emoji-sections.js';
export interface EmojiProps {
    /** A Unicode emoji, the image URL of a custom emoji, or an [icon name](/components/icon) such as `lock`. */
    value: string;
    /** The name without colons, such as `wave`. Adds the tooltip that emoji in messages have, with a large picture. */
    name?: string;
    /** What opens beside the emoji on a click, usually an [Emoji Popout](/components/emoji-popout). Only works together with `name`. */
    popout?: ReactNode;
    /** Loads the picture once it is near the visible part of the page, for long lists. */
    lazy?: boolean;
    /** Classes for the picture. */
    className?: string;
}
export declare function Emoji({ value, name, popout, lazy, className }: EmojiProps): import("react").JSX.Element;
/** The picker draws a picture even for signs shown as text in messages. */
export declare function EmojiImage({ value, lazy, className }: Omit<EmojiProps, 'name' | 'popout'>): import("react").JSX.Element;
