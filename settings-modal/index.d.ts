import { type ComponentProps, type ReactNode } from 'react';
import { type User } from '../avatar/index.js';
import { type IconName } from '../icon/index.js';
export type SettingsModalSubItem = string | {
    /** The `title` of a SettingsCategory on the page, or its `shortTitle` when it has one. */
    readonly label: string;
    /** A mark at the right: a word such as `Beta`, which becomes a blue badge, or an element. The word `New` is hidden while the category is marked. */
    readonly badge?: ReactNode;
};
export interface SettingsModalItem {
    /** The name of the page. It must be unique, because `selected` and `onSelect` use it. */
    readonly label: string;
    /** The icon before the name. */
    readonly icon: IconName;
    /** Draws the entry in red, as for Log Out. */
    readonly variant?: 'danger';
    /** A mark at the right: a word such as `New`, which becomes a blue badge, or an element such as a NumberBadge or an Icon. The word `New` is hidden while the page is open. */
    readonly badge?: ReactNode;
    /** The categories of the page, listed under the entry while the page is open. */
    readonly subItems?: readonly SettingsModalSubItem[];
}
export interface SettingsModalSection {
    /** The heading above the entries. */
    readonly title: string;
    /** Draws the title. When `false`, only screen readers get it. */
    readonly showTitle?: boolean;
    /** The pages in this section. */
    readonly items: readonly SettingsModalItem[];
}
export interface SettingsModalProps extends Omit<ComponentProps<'div'>, 'onSelect'> {
    /** The person whose picture and name are at the top of the sidebar. */
    user: User;
    /** The groups of pages in the sidebar, with a line between them. */
    sections: readonly SettingsModalSection[];
    /** The `label` of the open page, or `Profiles` for the entry with the picture. You keep it yourself and change it in `onSelect`. */
    selected: string;
    /** The category of the open page that is marked in the sidebar and scrolled into view at first. Without it, or if the page does not have it, the first one is marked. */
    defaultSubItem?: string;
    /** The text in the search bar at first. It finds pages by their name, their categories and the title of their section, also when other letters stand between, as `apprnc` finds Appearance. */
    defaultQuery?: string;
    /** Called with the `label` of the page that was clicked, or `Profiles`. */
    onSelect?: (label: string) => void;
    /** Draws the shade under the search bar as if the list is scrolled. */
    scrolled?: boolean;
    /** The version of Discord in small text at the end of the sidebar. */
    version?: string;
    /** The version of the desktop app, after `version` and a dot, such as `0.0.390 arm64 (74099)`. */
    appVersion?: string;
    /** Called with `copy-version` when someone clicks the version, and with `more` for the link that opens a menu in Discord. */
    onFooterAction?: (action: 'copy-version' | 'more') => void;
    /** The open page, a SettingsPanel. */
    children?: ReactNode;
}
export declare function SettingsModal({ user, sections, selected, defaultSubItem, defaultQuery, onSelect, scrolled, version, appVersion, onFooterAction, className, children, ...props }: SettingsModalProps): import("react").JSX.Element;
export type SettingsModalSidebarProps = Pick<SettingsModalProps, 'user' | 'selected' | 'defaultSubItem' | 'defaultQuery' | 'onSelect' | 'scrolled' | 'version' | 'appVersion' | 'onFooterAction'> & {
    /** The groups of pages in the sidebar, with a line between them. */
    sections: readonly SettingsModalSection[];
};
export declare function SettingsModalSidebar({ user, sections, selected, defaultSubItem, defaultQuery, onSelect, scrolled, version, appVersion, onFooterAction }: SettingsModalSidebarProps): import("react").JSX.Element;
export declare function SettingsModalProfile({ user, selected, onClick }: {
    /** The person whose picture and name are shown. */
    user: User;
    /** Draws the entry as the open page. */
    selected?: boolean;
    /** Called when the entry is clicked. */
    onClick?: () => void;
}): import("react").JSX.Element;
export interface SettingsModalSidebarItemProps extends Omit<SettingsModalItem, 'subItems'> {
    /** Whether the categories of this page are visible. Leave out for pages without a list. */
    expanded?: boolean;
    /** Draws the entry as the open page. */
    selected?: boolean;
    /** Draws it as if the pointer is over it. */
    hovered?: boolean;
    /** Called when the entry is clicked. */
    onClick?: () => void;
    /** A SettingsModalSubnav under the entry, while its page is open. */
    children?: ReactNode;
}
export declare function SettingsModalSidebarItem({ label, icon, variant, badge, selected, expanded, hovered, onClick, children }: SettingsModalSidebarItemProps): import("react").JSX.Element;
export declare function SettingsModalSubnav({ items, defaultSelected }: {
    /** The categories of the page. A click scrolls to the one with the same name. */
    items: readonly SettingsModalSubItem[];
    /** The category that is marked at first. Without it, or if it is not in `items`, the first one is. */
    defaultSelected?: string;
}): import("react").JSX.Element;
export declare function SettingsModalSidebarFooter({ version, appVersion, onFooterAction }: Pick<SettingsModalProps, 'version' | 'appVersion' | 'onFooterAction'>): import("react").JSX.Element;
