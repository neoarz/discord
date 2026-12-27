import { type ComponentProps, type ReactElement, type ReactNode } from 'react';
import { type IconName } from '../icon/index.js';
declare const ICON_VARIANTS: {
    readonly default: "bg-dc-background-mod-muted text-dc-text";
    readonly success: "bg-dc-background-feedback-mod-positive text-dc-icon-feedback-positive";
    readonly warning: "bg-dc-background-feedback-mod-warning text-dc-icon-feedback-warning";
    readonly severe: "bg-dc-opacity-orange-12 text-dc-orange-345";
    readonly danger: "bg-dc-background-feedback-mod-critical text-dc-icon-feedback-critical";
    readonly muted: "bg-dc-background-mod-muted text-dc-icon-muted";
};
declare const FIELD_LAYOUTS: {
    readonly switch: "flex justify-between gap-6";
    readonly select: "flex justify-between gap-6";
    readonly field: "flex flex-col gap-2";
};
export interface SettingsRowProps {
    /** The layout of the row, chosen by the control in it. */
    type?: keyof typeof FIELD_LAYOUTS | 'button' | 'link';
    /** The name of the setting. It also names the control for screen readers. */
    label: string;
    /** A smaller text under the label. A string is Discord Markdown, so `[Learn more](https://discord.com)` is a link. */
    description?: ReactNode;
    /** A mark after the label: a word such as `New`, which becomes a blue badge, or an element. */
    badge?: ReactNode;
    /** Lights up the row for a moment, as after a jump from the search results. */
    flash?: boolean;
    /** Draws the row faded and turns off the control in it. Not for `button` and `link`. */
    disabled?: boolean;
    /** A small text under the control, or under the description of a `switch`. A string is Discord Markdown. Not for `button` and `link`. */
    helperText?: string;
    /** A small red text with an icon, in place of `helperText`. Not for `button` and `link`. */
    error?: string;
    /** An InlineNotice under the row, such as the reason why the setting is disabled. */
    notice?: ReactNode;
    /** An icon in a square tile on the left of a `button` or `link`, or a small icon before the label of the other types. */
    icon?: IconName;
    /** The color of the tile around `icon`. Only for `button` and `link`. */
    iconVariant?: keyof typeof ICON_VARIANTS;
    /** A text on the right, before the button or the arrow. Only for `button` and `link`. */
    value?: ReactNode;
    /** Draws it as if the pointer is over it. Only for `link`. */
    hovered?: boolean;
    /** Called when the row is clicked. Only for `link`. */
    onClick?: () => void;
    /** Removes the minimum height and the space above and below, as in server settings. Not for `button` and `link`. */
    flush?: boolean;
    /** The control. Except in a `button` or `link`, pass a single element, so that the row can name it and turn it off. */
    children?: ReactNode;
    /** Classes for the row. */
    className?: string;
}
export declare const SETTINGS_ROW_FLASH = "relative isolate before:pointer-events-none before:absolute before:-inset-x-3 before:-inset-y-2 before:-z-1 before:animate-[dc-settings-flash_2.25s_ease] before:rounded-[12px] motion-reduce:before:animate-[dc-settings-flash-reduced_2.25s]";
export declare function SettingsRow({ type, flash, className, ...props }: SettingsRowProps): import("react").JSX.Element;
export declare function SettingsRowBadge({ children }: {
    /** A string becomes a blue badge. An element is drawn as it is. */
    children: ReactNode;
}): number | bigint | boolean | import("react").JSX.Element | Iterable<ReactNode> | Promise<string | number | bigint | boolean | import("react").ReactPortal | ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined;
export declare function SettingsRowText({ children }: {
    /** A string is drawn as Discord Markdown. An element is drawn as it is. */
    children: ReactNode;
}): number | bigint | boolean | import("react").JSX.Element | Iterable<ReactNode> | Promise<string | number | bigint | boolean | import("react").ReactPortal | ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined;
export declare function SettingsRowTextButton({ className, ...props }: ComponentProps<'button'>): import("react").JSX.Element;
export {};
