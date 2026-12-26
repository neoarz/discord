import type { ComponentProps } from 'react';
export interface SoundButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
    /** The name on the button, up to two lines. It is also the tooltip. */
    name: string;
    /** An emoji before the name, or the URL of a custom one. */
    emoji?: string;
    /** Everyone hears it right now. Draws a blurple border. */
    playing?: boolean;
    /** You need Nitro to use the sound. Covers it with a lock, or only while you point at it with `hover`. It can still be clicked. */
    locked?: boolean | 'hover';
    /** The server lost the boost level this sound needs. Covers it with a lock, says so in the tooltip and cannot be clicked. */
    unavailable?: boolean;
    /** The sound was just added. A light moves over it twice. */
    fresh?: boolean;
    /** A click adds the sound to a gift. Shows "Add" in place of the play icon. */
    add?: boolean;
    /** Fills the star in gold. */
    favorite?: boolean;
    /** Draws it as if the pointer is over it, with its buttons shown, for screenshots. */
    hovered?: boolean;
    /** Called by the button on the left, which plays the sound only for you. */
    onPreview?: () => void;
    /** Called by the star on the right. */
    onFavorite?: () => void;
}
export declare function SoundButton({ name, emoji, playing, locked, unavailable, fresh, add, disabled, favorite, hovered, onPreview, onFavorite, className, ...props }: SoundButtonProps): import("react").JSX.Element;
