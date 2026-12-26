import type { ReactNode } from 'react';
export interface SettingsPanelProps {
    /** The name of the page in the title bar. */
    title: string;
    /** A mark after the title: a word such as `New`, which becomes a blue badge, or an element. */
    badge?: ReactNode;
    /** The titles of the pages above this one, from the top down. They are drawn as links before the title, with a back arrow in front. */
    path?: readonly string[];
    /** Called with a title of `path` when its link is clicked. The back arrow gives the last one. */
    onNavigate?: (title: string) => void;
    /** Called by the close button, which is always drawn. */
    onClose?: () => void;
    /** An UnsavedChangesBar. It stays at the bottom, on top of the page. */
    unsavedChanges?: ReactNode;
    /** Something that stays in view at the top while the page scrolls, such as the message preview of Accessibility. */
    preview?: ReactNode;
    /** One or more SettingsCategory. A line is drawn between them. */
    children?: ReactNode;
    /** Classes for the whole page, title bar included. */
    className?: string;
}
export type SettingsPanelPageProps = Omit<SettingsPanelProps, 'title' | 'badge' | 'children'>;
export declare function SettingsPanel({ title, badge, path, onNavigate, onClose, unsavedChanges, preview, children, className }: SettingsPanelProps): import("react").JSX.Element;
export declare function SettingsPanelHeader({ title, badge, path, onNavigate, onClose }: Pick<SettingsPanelProps, 'title' | 'badge' | 'path' | 'onNavigate' | 'onClose'>): import("react").JSX.Element;
