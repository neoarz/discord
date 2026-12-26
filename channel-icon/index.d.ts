import { type IconProps } from '../icon/index.js';
declare const ICONS: {
    readonly text: {
        readonly basic: "text";
        readonly private: "text-lock";
        readonly spoiler: "text-spoiler";
        readonly ageRestricted: "text-warning";
    };
    readonly voice: {
        readonly basic: "voice-normal";
        readonly private: "voice-lock";
        readonly spoiler: "voice-normal-spoiler";
        readonly ageRestricted: "voice-warning";
    };
    readonly 'voice-video': {
        readonly basic: "video";
        readonly private: "video-lock";
        readonly spoiler: "voice-normal-spoiler";
        readonly ageRestricted: "voice-warning";
    };
    readonly 'screen-share': {
        readonly basic: "screen-arrow";
        readonly spoiler: "voice-normal-spoiler";
        readonly ageRestricted: "voice-warning";
    };
    readonly announcements: {
        readonly basic: "announcements";
        readonly private: "announcements-lock";
        readonly spoiler: "announcements-spoiler";
        readonly ageRestricted: "announcements-warning";
    };
    readonly stage: {
        readonly basic: "stage";
        readonly private: "stage-lock";
    };
    readonly forum: {
        readonly basic: "forum";
        readonly private: "forum-lock";
        readonly spoiler: "forum-spoiler";
        readonly ageRestricted: "forum-warning";
    };
    readonly media: {
        readonly basic: "image";
        readonly private: "image-lock";
        readonly spoiler: "forum-spoiler";
        readonly ageRestricted: "image-warning";
    };
    readonly 'game-invites': {
        readonly basic: "experimental-lfg";
        readonly private: "experimental-lfg-lock";
        readonly spoiler: "forum-spoiler";
        readonly ageRestricted: "forum-warning";
    };
    readonly app: {
        readonly basic: "apps";
        readonly private: "apps-lock";
        readonly spoiler: "apps-spoiler";
        readonly ageRestricted: "apps-warning";
    };
    readonly thread: {
        readonly basic: "thread";
        readonly private: "thread-lock";
        readonly ageRestricted: "thread-warning";
    };
    readonly 'media-thread': {
        readonly basic: "clips";
    };
    readonly post: {
        readonly basic: "chat";
        readonly ageRestricted: "thread-warning";
    };
    readonly rules: {
        readonly basic: "book-check";
    };
    readonly reports: {
        readonly basic: "flag";
    };
    readonly linked: {
        readonly basic: "text-controller";
    };
    readonly store: {
        readonly basic: "tag";
    };
    readonly directory: {
        readonly basic: "hub";
    };
    readonly category: {
        readonly basic: "folder";
    };
    readonly guide: {
        readonly basic: "sign-post";
    };
    readonly browse: {
        readonly basic: "channel-list-magnifying-glass";
    };
    readonly 'direct-message': {
        readonly basic: "at";
    };
};
export type ChannelType = keyof typeof ICONS;
export declare const CHANNEL_TYPES: ("text" | "announcements" | "forum" | "stage" | "thread" | "media" | "directory" | "guide" | "browse" | "voice" | "post" | "app" | "category" | "voice-video" | "screen-share" | "game-invites" | "media-thread" | "rules" | "reports" | "linked" | "store" | "direct-message")[];
export interface ChannelIconProps extends Omit<IconProps, 'name'> {
    /** The kind of channel, which decides the drawing. */
    type?: ChannelType;
    /** Adds a small lock, for a channel that not everyone can open. */
    private?: boolean;
    /** Shows the drawing for a spoiler channel. It goes before `private` and `locked`. */
    spoiler?: boolean;
    /** Adds a small warning sign. It goes before all other states, except in a private thread. */
    ageRestricted?: boolean;
    /** Shows only a lock, for a channel you cannot join. Works with `voice`, `voice-video` and `stage`. */
    locked?: boolean;
}
export declare function ChannelIcon({ type, private: isPrivate, spoiler, ageRestricted, locked, size, className, ...props }: ChannelIconProps): import("react").JSX.Element;
export {};
