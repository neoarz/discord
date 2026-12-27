import { type ComponentProps, type ReactNode } from 'react';
import { type IconName } from '../icon/index.js';
export interface MessageActionsProps extends ComponentProps<'div'> {
    /** The buttons that replace the normal ones while Shift is held. */
    shiftActions?: ReactNode;
}
/** The bar over the top right corner of a message. Pass it to `actions` of a Message. */
export declare function MessageActions({ shiftActions, className, children, onClick, onContextMenu, ...props }: MessageActionsProps): import("react").JSX.Element;
export interface MessageActionProps extends Omit<ComponentProps<'button'>, 'children'> {
    /** The tooltip and accessible name. For an emoji, its name with colons, such as `:fire:`. */
    label: string;
    /** The icon of the button, 20 pixels. */
    icon?: IconName;
    /** An emoji in place of `icon`, for a quick reaction: the character, or the URL of a custom one. */
    emoji?: string;
    /** A smaller second line in the tooltip, for a quick reaction. */
    hint?: 'Click to react' | 'Click to remove';
    /** Makes the icon red, for an action such as Delete. */
    variant?: 'danger';
    /** Keeps the background filled, for a reaction you already added or a menu that is open. */
    selected?: boolean;
    /** Draws the button as if the pointer is over it, with its tooltip open. */
    hovered?: boolean;
}
export declare function MessageAction({ label, icon, emoji, hint, variant, selected, hovered, disabled, className, ...props }: MessageActionProps): import("react").JSX.Element;
export declare function MessageActionSeparator(): import("react").JSX.Element;
