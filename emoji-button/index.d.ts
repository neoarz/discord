import { type ComponentProps } from 'react';
export interface EmojiButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
    /** The accessible name. It has no tooltip. */
    label?: string;
    /** Keeps the face large and in color while its picker is open. */
    open?: boolean;
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
    /** The face shown at first, from 0 to 76. Each time you point at the button it changes to a random one, unless it is `open`. */
    face?: number;
}
export declare function EmojiButton({ label, open, hovered, face: firstFace, className, onMouseEnter, ...props }: EmojiButtonProps): import("react").JSX.Element;
