import type { ReactNode } from 'react';
import { type IconName } from '../icon/index.js';
export interface ToastProps {
    /** Draws a green or a red box with an icon of its own. Without it, the box is gray. */
    variant?: 'success' | 'danger';
    /** An icon before the text. It is not drawn when there is a `variant` or a picture. */
    icon?: IconName;
    /** Any CSS color for `icon`. A variant uses its own color. */
    iconColor?: string;
    /** The URL of a round picture of a person, as after switching accounts. Not drawn with a `variant`. */
    avatar?: string;
    /** The server the toast is about. Not drawn with a `variant` or an `avatar`. */
    server?: {
        /** Its initials are drawn when there is no `iconUrl`. */
        readonly name: string;
        /** The URL of the picture of the server. */
        readonly iconUrl?: string;
    };
    /** The URL of any other picture. Not drawn with a `variant`, an `avatar` or a `server`. */
    image?: string;
    /** A character such as an emoji in place of a picture. Not drawn with a `variant` or any other picture. */
    emoji?: string;
    /** The text. It is cut off after two lines. */
    children: ReactNode;
    /** Classes for the box. */
    className?: string;
}
export declare function Toast({ variant, icon, iconColor, avatar, server, image, emoji, children, className }: ToastProps): import("react").JSX.Element;
