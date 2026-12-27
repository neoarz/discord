import { type ComponentProps } from 'react';
import type { User } from '../avatar/index.js';
export interface AutocompleteCommandOption {
    /** The name of the option, in a small box after the command. */
    readonly name: string;
    /** Shows the name. Options without it are only counted, as `+1 optional`. */
    readonly required?: boolean;
}
export interface AutocompleteCommandProps extends Omit<ComponentProps<'button'>, 'name' | 'children'> {
    /** The name of the command, without the slash. */
    name: string;
    /** What the command does, in one line below the name. */
    description: string;
    /** What you can fill in. They show while you point at the command, or while it is `selected`. */
    options?: readonly AutocompleteCommandOption[];
    /** The app the command belongs to: a picture at the start and the name at the end. Without it the end says Built-In. */
    user?: User;
    /** Hides the picture of the app, for a list where the app is already the heading. */
    compact?: boolean;
    /** Fills the row and shows the options, for the command that Enter would choose. */
    selected?: boolean;
}
export declare function AutocompleteCommand({ name, description, options, user, compact, selected, className, ...props }: AutocompleteCommandProps): import("react").JSX.Element;
export interface AutocompleteCommandGroup {
    /** The app. Leave it out for the commands of Discord itself, which are named Built-In. */
    readonly user?: User;
    /** A Frequently Used group with a clock. Give each command its own `user` for the app picture and name. */
    readonly frequent?: boolean;
    /** The commands below the name of the app. An empty list says that you may not use any. */
    readonly commands: readonly Pick<AutocompleteCommandProps, 'name' | 'description' | 'options' | 'user'>[];
    /** Draws gray bars below the commands while more of them load. */
    readonly loading?: boolean;
}
export interface AutocompleteCommandBrowserProps {
    /** One group per app, in order. */
    groups: readonly AutocompleteCommandGroup[];
    /** The app that is marked at the left while all commands show, counted from 0. A click on an app shows only its commands, and a second click shows all again. */
    defaultSelectedIndex?: number;
    /** Classes for the outside. */
    className?: string;
    /** Called when a command is clicked, with its name without the slash and its app. */
    onSelect?: (name: string, user?: User) => void;
}
export declare function AutocompleteCommandBrowser({ groups, defaultSelectedIndex, className, onSelect }: AutocompleteCommandBrowserProps): import("react").JSX.Element;
