import { type ReactNode } from 'react';
export interface Reaction {
    /** The emoji: a character, or the URL of a custom one. An emoji can be in the list twice: once as a Super Reaction, and once without. */
    readonly emoji: string;
    /** How many people reacted, including you when `selected` is set. Leave it out to show only the emoji. */
    readonly count?: number;
    /** You reacted with this emoji, so it is blue. After a click on the emoji, Reactions keeps its state itself. */
    readonly selected?: boolean;
    /** The name without colons, such as `thumbsup`. Together with `count` it adds the tooltip that says who reacted. */
    readonly name?: string;
    /** The people the tooltip names, up to three in Discord. The rest of `count` becomes a number, such as `14 others`. */
    readonly userNames?: readonly string[];
    /** Makes it a Super Reaction, which glows. Set it to the main color of the emoji, such as `#ffcc4d`. */
    readonly superColor?: string;
    /** Adds "See emoji details" to the tooltip, for an emoji of a server you are not in. A click on it shows this. */
    readonly details?: ReactNode;
}
export interface ReactionsProps {
    /** The emoji in order. One with a `count` of 0 is not drawn. */
    reactions: readonly Reaction[];
    /** Shows the button at the end that adds another emoji. */
    showAddButton?: boolean;
    /** You can see who reacted, but not react. It also hides the add button. */
    readOnly?: boolean;
    /** Adds a button such as `+3` for emoji that are not shown, as under a forum post. */
    hiddenCount?: number;
    /** You have Nitro, so the tooltip of a Super Reaction offers to add one. Without it the tooltip asks you to get Nitro. */
    hasNitro?: boolean;
    /** Called when you click an emoji, with the emoji, whether you now react with it, and whether it is a Super Reaction. Not called with `readOnly`. */
    onToggle?: (emoji: string, selected: boolean, isSuper: boolean) => void;
    /** What the button at the end opens, such as an EmojiPicker with `type="reaction"`. Call `add` with the chosen emoji: you then react with it, and the picker closes. */
    picker?: (add: (emoji: string) => void) => ReactNode;
    /** Called by the button at the end. */
    onAdd?: () => void;
    /** Called by the button that `hiddenCount` adds, and by a click on a tooltip with the emoji it is about. Discord then lists who reacted. */
    onViewAll?: (emoji?: string) => void;
    /** Called without `hasNitro`, by a click on a Super Reaction and by "Unlock with Nitro" in its tooltip. */
    onUnlockNitro?: () => void;
    /** Classes for the row. */
    className?: string;
}
export declare function Reactions({ reactions, showAddButton, readOnly, hiddenCount, hasNitro, picker, onToggle, onAdd, onViewAll, onUnlockNitro, className }: ReactionsProps): import("react").JSX.Element | null;
