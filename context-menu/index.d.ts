import { type ComponentProps, type ReactNode } from 'react';
import { type Status } from '../avatar/index.js';
import { Checkbox } from '../checkbox/index.js';
import { type IconName } from '../icon/index.js';
import { Radio } from '../radio/index.js';
import { Switch } from '../switch/index.js';
import { type TextInputProps } from '../text-input/index.js';
export interface ContextMenuProps extends ComponentProps<'div'> {
    /** Called when the menu should close: after a click on an item, and by Escape. A menu in a [Popout](/components/popout) closes without it. */
    onClose?: () => void;
    /** Shows a spinner in place of the items. */
    loading?: boolean;
}
export declare function ContextMenu({ onClose, loading, className, children, ...props }: ContextMenuProps): import("react").JSX.Element;
declare const CONTROLS: {
    readonly checkbox: {
        readonly role: "menuitemcheckbox";
        readonly Control: typeof Checkbox;
    };
    readonly radio: {
        readonly role: "menuitemradio";
        readonly Control: typeof Radio;
    };
    readonly switch: {
        readonly role: "menuitemcheckbox";
        readonly Control: typeof Switch;
    };
};
declare const VARIANTS: {
    readonly danger: "text-dc-text-feedback-critical outline-none dc-hover:bg-dc-background-feedback-mod-critical";
    readonly premium: "[&>svg]:text-dc-guild-boosting-pink dc-hover:[&>svg]:text-dc-interactive-text-active";
    readonly 'premium-gradient': "text-dc-text-strong dc-hover:bg-[linear-gradient(270deg,var(--dc-premium-tier-2-pink-for-gradients),var(--dc-premium-tier-2-pink-for-gradients-2)_33.63%,var(--dc-premium-tier-2-purple-for-gradients))] dc-hover:text-white";
    readonly success: "text-dc-green-230 dc-hover:bg-dc-green-230 dc-hover:text-white active:bg-dc-green-360";
};
export interface ContextMenuItemProps extends ComponentProps<'div'> {
    /** An icon after the text. */
    icon?: IconName;
    /** An icon before the text. */
    iconStart?: IconName;
    /** The URL of a round picture before the text. */
    avatar?: string;
    /** An emoji before the text, or the URL of a custom one. */
    emoji?: string;
    /** The URL of a square picture before the text. */
    image?: string;
    /** The colored dot of a status before the text. */
    status?: Status;
    /** The dot of a role before the text, in any CSS color. Several colors make a gradient. */
    roleColor?: string | readonly string[];
    /** A small line under the text. */
    subtext?: string;
    /** Anything after the text, such as a [KeyCombo](/components/key-combo). */
    hint?: ReactNode;
    /** A short word in a [Badge](/components/badge) after the text, such as `New`. */
    badge?: string;
    /** The color. `danger` is for an action that cannot be undone. `premium` only colors the icons pink, and `premium-gradient` only shows its color while you point at the item. */
    variant?: keyof typeof VARIANTS;
    /** Draws a control after the text. A checkbox and a switch change when you click them, a radio only through `checked`. */
    type?: keyof typeof CONTROLS;
    /** Whether the control is on. Update it in `onClick`. It needs `type`. */
    checked?: boolean;
    /** Whether the control starts on, when you do not use `checked`. */
    defaultChecked?: boolean;
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
    /** The items of a second menu, which opens beside this item while you point at it. `true` draws only the arrow. */
    submenu?: ReactNode;
    /** Shows moving dots after the text, while the app does the work. */
    loading?: boolean;
    /** A text that a click on the item copies. */
    copies?: string;
    /** Leaves the menu open after a click. Items with a `type` always do. */
    keepOpen?: boolean;
    /** Fades the item. It cannot be clicked. */
    disabled?: boolean;
}
export declare function ContextMenuItem({ icon, iconStart, avatar, emoji, image, status, roleColor, subtext, hint, badge, variant, type, checked, defaultChecked, hovered, submenu, loading, copies, keepOpen, disabled, className, onClick, children, ...props }: ContextMenuItemProps): import("react").JSX.Element;
export interface ContextMenuControlProps extends ComponentProps<'div'> {
    /** A line above the control, such as `User Volume`. */
    label?: string;
    /** Fades the row. Set it on the control too. */
    disabled?: boolean;
}
/** A row that is not an item, such as a Slider with a `label`, or buttons side by side. A click in it leaves the menu open. */
export declare function ContextMenuControl({ label, disabled, className, children, ...props }: ContextMenuControlProps): import("react").JSX.Element;
export interface ContextMenuInputProps extends Omit<TextInputProps, 'aria-label'> {
    /** A line above the field, and its accessible name. */
    label: string;
}
export declare function ContextMenuInput({ label, disabled, ...props }: ContextMenuInputProps): import("react").JSX.Element;
export interface ContextMenuGroupProps extends ComponentProps<'div'> {
    /** The gray heading above the items. */
    label: string;
}
export declare function ContextMenuGroup({ label, children, ...props }: ContextMenuGroupProps): import("react").JSX.Element;
export declare function ContextMenuSeparator(): import("react").JSX.Element;
export interface ContextMenuEntry extends Pick<ContextMenuItemProps, 'icon' | 'iconStart' | 'roleColor' | 'subtext' | 'badge' | 'variant' | 'type' | 'defaultChecked' | 'submenu' | 'keepOpen' | 'disabled'> {
    /** The text of the item. It has to be different from the others in its section. */
    readonly label: string;
}
export interface ContextMenuSectionsProps {
    /** One list of items per section, with a line between two sections. Entries that are `false` or `undefined` are left out, and so are empty sections. */
    sections: readonly (readonly (ContextMenuEntry | false | undefined)[])[];
    /** The `label` of the item to draw as if the pointer is over it, for screenshots. */
    hoveredItem?: string;
    /** Called with the `label` of the item that was clicked. */
    onSelect?: (label: string) => void;
}
export declare function ContextMenuSections({ sections, hoveredItem, onSelect }: ContextMenuSectionsProps): import("react").JSX.Element[];
export {};
