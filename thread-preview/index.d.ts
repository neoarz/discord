import type { ComponentProps, ReactNode } from 'react';
import type { User } from '../avatar/index.js';
import { MESSAGE_ATTACHMENTS } from '../message/index.js';
export interface ThreadPreviewProps extends ComponentProps<'div'> {
    /** The name of the thread. It is cut off when it does not fit beside the count. */
    name: string;
    /** A number, or a text such as `50+`. With 0 the link says See Thread. From 100,000 it says `100k+`. */
    messageCount: number | string;
    /** The newest message, on the second line. Leave it out when it is old, and the line says there are no recent messages. */
    lastMessage?: ThreadPreviewMessage;
    /** When someone last wrote, such as `3d ago`. Only shown without a `lastMessage`. */
    time?: string;
}
export interface ThreadPreviewMessage {
    /** Who wrote it: a small picture, the name, and the app tag for an app. */
    readonly user: User;
    /** The ServerTag after the name. */
    readonly userTag?: ReactNode;
    /** Adds the arrow before a forwarded message. */
    readonly forwarded?: boolean;
    /** The text, in Discord Markdown, cut off after one line. Leave it out when the message has only an attachment. */
    readonly text?: string;
    /** The icon after the text. Without `text` it also chooses the words, such as `Click to see sticker`. A message with neither counts as an `image`. */
    readonly attachment?: keyof typeof MESSAGE_ATTACHMENTS;
    /** When it was sent, such as `2m ago`. */
    readonly time: string;
    /** Why the text is not shown. `hidden` says View in channel, for a thread you have to open first. */
    readonly state?: keyof typeof PLACEHOLDERS;
}
declare const PLACEHOLDERS: {
    readonly blocked: "Blocked message";
    readonly ignored: "Ignored message";
    readonly hidden: "View in channel";
};
export declare function ThreadPreview({ name, messageCount, lastMessage, time, className, onClick, onKeyDown, ...props }: ThreadPreviewProps): import("react").JSX.Element;
export {};
