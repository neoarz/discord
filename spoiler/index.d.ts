import { type ReactNode } from 'react';
export interface SpoilerProps {
    /** `spoiler` covers it with a button. `sensitive` is for pictures that Discord's filter found. `obscured` is for ones it is not sure about: a cover without words or a button. */
    type?: 'spoiler' | 'sensitive' | 'obscured';
    /** It is one of several pictures in a message. A `sensitive` one then only shows the icon, without the words. */
    grouped?: boolean;
    /** Starts without the cover. */
    defaultRevealed?: boolean;
    /** Draws the cover as if the pointer is over it, for screenshots. */
    hovered?: boolean;
    /** Called when the cover goes away, and when it comes back. */
    onRevealedChange?: (revealed: boolean) => void;
    /** Classes for the box. Match its round corners to what is inside. */
    className?: string;
    /** A picture, an embed or a file. */
    children: ReactNode;
}
/** Covers a picture, an embed or a file until it is clicked. For a word inside a text, write `||word||` in Markdown. */
export declare function Spoiler({ type, grouped, defaultRevealed, hovered, onRevealedChange, className, children }: SpoilerProps): import("react").JSX.Element;
