import { type ReactNode } from 'react';
import { type PopoverProps } from '../popover/index.js';
export interface SettingsCategoryProps {
    /** The large heading. Without it, `description`, `info`, `badge` and `actions` are not drawn either. */
    title?: string;
    /** The name of the category in the sidebar of a SettingsModal, when it differs from the title or there is none. */
    shortTitle?: string;
    /** A smaller text under the title. A string is Discord Markdown. */
    description?: ReactNode;
    /** A Popover that opens from an information icon after the description. Needs a `description`. */
    info?: PopoverProps;
    /** Lights up the category for a moment, as after a jump from the search results. */
    flash?: boolean;
    /** A mark after the title: a word such as `Beta`, which becomes a blue badge, or an element. */
    badge?: ReactNode;
    /** Buttons on the right of the title. */
    actions?: ReactNode;
    /** An InlineNotice between the title and the settings. */
    notice?: ReactNode;
    /** Rows and groups of rows, below each other. */
    children?: ReactNode;
    /** Classes for the outer box. */
    className?: string;
}
export declare function SettingsCategory({ title, shortTitle, description, info, flash, badge, actions, notice, children, className }: SettingsCategoryProps): import("react").JSX.Element;
export interface SettingsCategoryFieldSetProps {
    /** The question the rows answer, such as "Notify me when...". */
    title: string;
    /** Draws the title. When `false`, only screen readers get it. */
    showTitle?: boolean;
    /** A smaller text under the title. A string is Discord Markdown. */
    description?: ReactNode;
    /** Puts the rows closer together: 8 pixels apart in place of 16. */
    compact?: boolean;
    /** The rows, below each other. */
    children?: ReactNode;
    /** Classes for the outer box. */
    className?: string;
}
export declare function SettingsCategoryFieldSet({ title, showTitle, description, compact, children, className }: SettingsCategoryFieldSetProps): import("react").JSX.Element;
export interface SettingsCategoryListProps {
    /** How many rows are always shown. The others are folded behind a row that opens them. Without it, all rows are shown. */
    visibleCount?: number;
    /** What the folded rows are called, such as `sounds` for "Show 3 more sounds". Without it, they are called items. */
    itemName?: string;
    /** What a single folded row is called, such as `sound` for "Show 1 more sound". Without it, it is called item. */
    singleItemName?: string;
    /** A few names of folded rows, shown while they are folded. */
    description?: string;
    /** Shows the folded rows at first. */
    defaultOpen?: boolean;
    /** The rows. Each one counts for `visibleCount`. */
    children?: ReactNode;
    /** Classes for the outer box. */
    className?: string;
}
export declare function SettingsCategoryList({ visibleCount, itemName, singleItemName, description, defaultOpen, children, className }: SettingsCategoryListProps): import("react").JSX.Element;
export interface SettingsCategoryAccordionProps {
    /** The text of the row while it is closed, such as "Show Advanced Voice Settings". */
    title: string;
    /** The text of the row while it is open, such as "Hide Advanced Voice Settings". */
    openTitle: string;
    /** A few names of the settings inside, shown while it is closed. */
    description?: string;
    /** Shows the settings inside at first. */
    defaultOpen?: boolean;
    /** The settings that are hidden while it is closed. */
    children?: ReactNode;
    /** Classes for the outer box. */
    className?: string;
}
export declare function SettingsCategoryAccordion({ title, openTitle, description, defaultOpen, children, className }: SettingsCategoryAccordionProps): import("react").JSX.Element;
export declare function SettingsCategorySplit({ children, className }: {
    /** The controls, two in a row. In a window of 800 pixels or less, each has a row of its own. */
    children?: ReactNode;
    /** Classes for the outer box. */
    className?: string;
}): import("react").JSX.Element;
export interface SettingsCategoryCardProps {
    /** The row at the top, usually the setting that turns the others on. */
    header?: ReactNode;
    /** The rows that depend on the `header`, in the box under it. */
    children?: ReactNode;
    /** Classes for the card. */
    className?: string;
}
export declare function SettingsCategoryCard({ header, children, className }: SettingsCategoryCardProps): import("react").JSX.Element;
/** Links to other pages, at the end of a category. The rows are of the type `link`. */
export declare function SettingsCategoryRelated({ children, className }: {
    /** Rows of the type `link`. */
    children?: ReactNode;
    /** Classes for the outer box. */
    className?: string;
}): import("react").JSX.Element;
