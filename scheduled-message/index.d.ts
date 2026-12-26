import type { ReactNode } from 'react';
import { type IconName } from '../icon/index.js';
declare const ACTIONS: readonly [{
    readonly name: "send";
    readonly icon: "send-message";
    readonly label: "Send now";
}, {
    readonly name: "edit";
    readonly icon: "pencil";
    readonly label: "Edit message";
}, {
    readonly name: "reschedule";
    readonly icon: "clock";
    readonly label: "Edit schedule time";
}, {
    readonly name: "cancel";
    readonly icon: "circle-x";
    readonly label: "Cancel scheduled message";
}];
export type ScheduledMessageAction = (typeof ACTIONS)[number]['name'];
export interface ScheduledMessageProps {
    /** The channel, person or group it will be sent to. */
    name: string;
    /** An icon before the name, such as `text` for a channel. Leave it out for a person or group. */
    icon?: IconName;
    /** The line under the name: the server, `Game Night › Voice` with a category, or `3 Members` for a group. */
    subtext?: string;
    /** The picture of the server, person or group. A server without one shows its initials. */
    iconUrl?: string;
    /** `channel` draws a square server picture. `direct-message` draws a round one, for a person or a group. */
    type?: 'channel' | 'direct-message';
    /** When it will be sent, such as `December 26, 2026 at 8:00 PM`. It follows the words `Message scheduled for`. */
    time: string;
    /** Why it could not be sent. It replaces the line with the time and turns the icon red. */
    error?: string;
    /** The number of attachments, in a line below the message. With 0 there is no line. */
    attachmentCount?: number;
    /** Shows a spinner in place of the message and disables the buttons, while it is being sent or canceled. */
    loading?: boolean;
    /** Called by the buttons with `send`, `edit`, `reschedule` or `cancel`. */
    onAction?: (action: ScheduledMessageAction) => void;
    /** Called by the picture, the name and the line under it, to go to the channel or server. */
    onNavigate?: (to: 'channel' | 'server') => void;
    /** The Message that will be sent. */
    children: ReactNode;
    /** Classes for the card. */
    className?: string;
}
export declare function ScheduledMessage({ name, icon, subtext, iconUrl, type, time, error, attachmentCount, loading, onAction, onNavigate, children, className }: ScheduledMessageProps): import("react").JSX.Element;
export declare function ScheduledMessageUnavailable({ onCancel, className }: {
    /** Called by the button that cancels the message. */
    onCancel?: () => void;
    /** Classes for the card. */
    className?: string;
}): import("react").JSX.Element;
export {};
