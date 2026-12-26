import { type ComponentProps } from 'react';
export interface EmojiSelectProps extends Omit<ComponentProps<'button'>, 'children' | 'value'> {
    /** The chosen emoji, or the URL of a custom one. Without it, a gray face is shown. */
    emoji?: string;
    /** The text beside the emoji in a `field`, without colons. Without it, the name from the [EmojiPicker](/components/emoji-picker) is used. */
    name?: string;
    /** The accessible name, and the text of an empty `field`. Without it, that is `Add Emoji`, or `Click to select` in a `field`. */
    label?: string;
    /** `button` is a square of 40 pixels. `field` is a wide box that also shows the name. */
    variant?: 'button' | 'field';
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
    /** Called by the button that removes the emoji. It is shown only in a `field` with an emoji, while you point at it. */
    onRemove?: () => void;
}
/** Shows the chosen emoji. Open the emoji picker yourself in `onClick`. */
export declare function EmojiSelect({ emoji, name, variant, label, hovered, disabled, onRemove, className, ...props }: EmojiSelectProps): import("react").JSX.Element;
