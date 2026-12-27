import { type ComponentProps, type ReactNode } from 'react';
import { type TabBarProps } from '../tab-bar/index.js';
declare const WIDTHS: {
    readonly default: "max-w-[740px] px-10 pt-15 pb-20";
    readonly wide: "max-w-[740px] pt-15 pr-2.5 pb-20 pl-10";
    readonly minimal: "max-w-[740px] pr-10";
    readonly fluid: "";
};
export interface SettingsViewProps extends Omit<ComponentProps<'div'>, 'title' | 'onSelect'> {
    /** Your own content for the left column. It replaces `title` and `tabs`. */
    sidebar?: ReactNode;
    /** The name of the server or channel, above the list of pages. */
    title?: ReactNode;
    /** The list of pages under the title, with headers and separators between them. */
    tabs?: TabBarProps['tabs'];
    /** The `value` of the open page. Without it, the list opens at the first page and follows the clicks itself. */
    selected?: string;
    /** Called with the `value` of the page that was clicked. */
    onSelect?: (value: string) => void;
    /** The space around the page. All but `fluid` limit its width to 740 pixels. */
    size?: keyof typeof WIDTHS;
    /** An UnsavedChangesBar. It stays at the bottom, on top of the page. */
    unsavedChanges?: ReactNode;
    /** Called by the round close button on the right, which is always drawn. */
    onClose?: () => void;
    /** The open page, usually a SettingsViewHeader with fields under it. */
    children?: ReactNode;
}
export declare function SettingsView({ sidebar, title, tabs, selected, onSelect, size, unsavedChanges, onClose, className, children, ...props }: SettingsViewProps): import("react").JSX.Element;
export declare function SettingsViewCloseButton({ onClick }: {
    /** Called when the button is clicked. The Escape key does not call it. */
    onClick?: () => void;
}): import("react").JSX.Element;
export interface SettingsViewHeaderProps {
    /** The name of the page, or of the group of fields. */
    title: string;
    /** A smaller text under the title. A string is Discord Markdown. */
    description?: ReactNode;
    /** A mark after the title: a word such as `New`, which becomes a blue badge, or an element. */
    badge?: ReactNode;
    /** Buttons on the right of the title. */
    actions?: ReactNode;
    /** Classes for the outer box. */
    className?: string;
}
export declare function SettingsViewHeader({ title, description, badge, actions, className }: SettingsViewHeaderProps): import("react").JSX.Element;
export interface SettingsViewFieldSetProps extends Omit<SettingsViewHeaderProps, 'actions'> {
    /** The fields, below each other. Give each SettingsRow `flush`. */
    children?: ReactNode;
}
/** Fields under one heading. Its rows are SettingsRow with `flush`. */
export declare function SettingsViewFieldSet({ title, description, badge, children, className }: SettingsViewFieldSetProps): import("react").JSX.Element;
export {};
