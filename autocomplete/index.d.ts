import type { ComponentProps, ReactNode } from 'react';
import { type Status } from '../avatar/index.js';
import { type ChannelType } from '../channel-icon/index.js';
export { AutocompleteGif, AutocompleteGifs, type AutocompleteGifProps, type AutocompleteGifsProps } from './autocomplete-gifs.js';
export { AutocompleteMessage, type AutocompleteMessageProps } from './autocomplete-message.js';
export { AutocompleteCommand, AutocompleteCommandBrowser, type AutocompleteCommandBrowserProps, type AutocompleteCommandGroup, type AutocompleteCommandOption, type AutocompleteCommandProps } from './autocomplete-commands.js';
export interface AutocompleteProps extends ComponentProps<'div'> {
    /** The accessible name of the list, such as `Members`. It is not drawn. */
    label?: string;
}
/** The list above the message box. Put titles and options in it. */
export declare function Autocomplete({ label, className, ...props }: AutocompleteProps): import("react").JSX.Element;
export interface AutocompleteTitleProps {
    /** What the options below are, such as `Members`. */
    children: string;
    /** What you typed, with its first character, such as `#ga`. The title then reads `Text channels matching #ga`. */
    query?: ReactNode;
}
export declare function AutocompleteTitle({ children, query }: AutocompleteTitleProps): import("react").JSX.Element;
export interface AutocompleteOptionProps extends Omit<ComponentProps<'button'>, 'children'> {
    /** The name of the suggestion, such as `neo`, `game-night` or `:game_die:`. */
    children: ReactNode;
    /** Small text at the right end: a username, a category or a server. */
    description?: string;
    /** A small second line below the name, such as `Similar to: wave`. */
    subtext?: ReactNode;
    /** The URL of a round picture at the start, for a person. */
    avatar?: string;
    /** The dot on the `avatar`. Without an `avatar` it is not drawn. */
    status?: Status;
    /** The icon of a channel at the start. Not drawn with an `avatar`. */
    channelType?: ChannelType;
    /** An emoji at the start, in a lower row. Not drawn with an `avatar` or `channelType`. */
    emoji?: string;
    /** The color of a role, for the name or for the dot of `roleDot`. */
    roleColor?: string;
    /** Puts `roleColor` in a dot before the name, and leaves the name in the normal color. */
    roleDot?: boolean;
    /** Any other picture at the start, such as a small Sticker. Only drawn without `avatar`, `channelType` and `emoji`. */
    image?: ReactNode;
    /** Fills the row, for the suggestion that Enter would choose. Only one row should have it. */
    selected?: boolean;
}
export declare function AutocompleteOption({ children, description, subtext, avatar, status, channelType, emoji, roleColor, roleDot, image, selected, className, ...props }: AutocompleteOptionProps): import("react").JSX.Element;
export interface AutocompleteNitroOfferProps extends Omit<ComponentProps<'button'>, 'children'> {
    /** How many more emoji match. */
    count: number;
    /** The URLs of these emoji. The first three are drawn. */
    emoji: readonly string[];
    /** Fills the row, for the suggestion that Enter would choose. */
    selected?: boolean;
}
export declare function AutocompleteNitroOffer({ count, emoji, selected, className, ...props }: AutocompleteNitroOfferProps): import("react").JSX.Element;
export declare function AutocompleteDivider(): import("react").JSX.Element;
export declare function AutocompleteLoading(): import("react").JSX.Element;
