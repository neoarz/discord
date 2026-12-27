import type { ComponentProps } from 'react';
declare const CHANNEL_ICONS: {
    readonly text: "text";
    readonly 'text-nsfw': "text-warning";
    readonly 'voice-nsfw': "voice-warning";
    readonly 'announcements-nsfw': "announcements-warning";
    readonly 'forum-nsfw': "forum-warning";
    readonly 'media-nsfw': "image-warning";
    readonly guide: "sign-post";
    readonly browse: "channel-list-magnifying-glass";
    readonly 'linked-roles': "link";
    readonly voice: "voice-normal";
    readonly stage: "stage";
    readonly announcements: "announcements";
    readonly forum: "forum";
    readonly media: "image";
    readonly thread: "thread";
    readonly post: "chat";
    readonly locked: "lock";
    readonly message: "chat";
    readonly app: "apps";
    readonly 'app-nsfw': "apps-warning";
    readonly 'text-spoiler': "text-spoiler";
    readonly 'voice-spoiler': "voice-normal-spoiler";
    readonly 'announcements-spoiler': "announcements-spoiler";
    readonly 'forum-spoiler': "forum-spoiler";
    readonly 'app-spoiler': "apps-spoiler";
};
export type MentionChannelType = keyof typeof CHANNEL_ICONS;
export declare const MENTION_CHANNEL_TYPES: ("message" | "text" | "announcements" | "announcements-spoiler" | "forum" | "forum-spoiler" | "stage" | "text-spoiler" | "thread" | "media" | "locked" | "text-nsfw" | "voice-nsfw" | "announcements-nsfw" | "forum-nsfw" | "media-nsfw" | "guide" | "browse" | "linked-roles" | "voice" | "post" | "app" | "app-nsfw" | "voice-spoiler" | "app-spoiler")[];
export interface MentionProps extends Omit<ComponentProps<'span'>, 'children'> {
    /** What it points to. It picks the sign or the icon before the name. */
    type?: 'user' | 'role' | 'channel' | 'command' | 'everyone' | 'game' | 'attachment';
    /** The name without the sign. A channel name of more than 32 characters is cut off. */
    name: string;
    /** An unknown channel uses italics. Unknown roles and commands are plain text. */
    unresolved?: boolean;
    /** Leaves out the hover and click in a message preview. */
    preview?: boolean;
    /** The color of the text and, lighter, of the background, for a role. Any CSS color works. */
    color?: string;
    /** The icon before the name of a channel. It needs `type` to be `channel`. */
    channelType?: MentionChannelType;
    /** Draws a link to a message in the channel: an arrow and a chat icon after the name. */
    message?: boolean;
    /** The server of a channel that is in another one. It stands before the channel, with an arrow between them. */
    server?: {
        /** The name of the server. */
        readonly name: string;
        /** The URL of its icon. Without one, the initials of the server are drawn. */
        readonly iconUrl?: string;
    };
    /** The URL of the icon of a game. Without one, a general icon is drawn. */
    gameIcon?: string;
}
export declare function Mention({ type, name, unresolved, preview, color, channelType, message, server, gameIcon, className, style, onClick, onKeyDown, ...props }: MentionProps): import("react").JSX.Element;
export {};
