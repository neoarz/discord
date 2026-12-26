import type { ComponentProps } from 'react';
import type { User } from '../avatar/index.js';
declare const TYPES: {
    readonly mentions: "bg-dc-background-feedback-notification text-dc-badge-primary-text";
    readonly unread: "text-dc-interactive-text";
    readonly voice: "bg-dc-notice-background-positive text-dc-notice-text-positive";
};
export interface UnreadBarProps extends Omit<ComponentProps<'button'>, 'type' | 'children'> {
    /** What is out of sight: `unread` channels, `mentions` in red, or people in `voice` in green. */
    type?: keyof typeof TYPES;
    /** Puts it at the `top` or `bottom` edge. The arrow of `unread` points the same way. */
    side?: 'top' | 'bottom';
    /** The number of mentions, or of people in voice channels. `unread` does not show it. */
    count?: number;
    /** Small pictures of the people in voice channels, four at most. Only `voice` shows them. */
    users?: readonly User[];
}
/** Floats over its nearest `relative` parent. */
export declare function UnreadBar({ type, side, count, users, className, ...props }: UnreadBarProps): import("react").JSX.Element;
export {};
