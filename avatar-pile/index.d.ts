import type { ComponentProps } from 'react';
import type { User } from '../avatar/index.js';
declare const SIZES: {
    readonly 16: {
        readonly overlap: 3;
        readonly icon: 10;
        readonly more: "px-1 text-[10px]";
    };
    readonly 24: {
        readonly overlap: 6;
        readonly icon: 15;
        readonly more: "px-2 text-[12px]";
    };
    readonly 32: {
        readonly overlap: 8;
        readonly icon: 20;
        readonly more: "px-2 text-[12px]";
    };
    readonly 56: {
        readonly overlap: 14;
        readonly icon: 35;
        readonly more: "px-2 text-[24px]";
    };
};
export interface AvatarPileProps extends Omit<ComponentProps<'div'>, 'children' | 'onSelect'> {
    /** The people, first to last. `empty` draws a free place, and `unknown` a gray person without a name. */
    users: readonly (User | 'empty' | 'unknown')[];
    /** How many people there are in total, when `users` holds only some of them. The last circle then shows how many are missing, or `10+` once the total reaches a `max` of 10. */
    count?: number;
    /** A quieter color for the number. More than 99 hidden people then read `>99` in place of `+99`. */
    countColor?: 'subtle' | 'muted';
    /** The most circles to draw, including the one with the number. Exactly this many `users` are all drawn, so with a higher `count` the number is one circle more. */
    max?: number;
    /** The Quick Switcher and Unread Bar use `compact`, with 4 pixels of overlap and a short bar for the number. */
    look?: 'default' | 'compact';
    /** Shows the name of each person in a tooltip. */
    showNames?: boolean;
    /** The width and height of each circle in pixels. */
    size?: keyof typeof SIZES;
    /** Draws the free places and the number darker, for a pile on top of a picture. */
    overlay?: boolean;
    /** Makes the pictures buttons. Called with the person you click. */
    onSelect?: (user: User) => void;
    /** Draws a speaker icon before the pictures, as for people in a voice channel. */
    showVoiceIcon?: boolean;
}
export declare function AvatarPile({ users, count, countColor, max, look, showNames, size, overlay, onSelect, showVoiceIcon, className, ...props }: AvatarPileProps): import("react").JSX.Element;
export {};
