import type { ComponentProps, ReactNode } from 'react';
import { type IconName } from '../icon/index.js';
export interface TitleBarProps extends Omit<ComponentProps<'header'>, 'title'> {
    /** Which window buttons are drawn: colored dots on the left for macOS, or three buttons on the right for Windows. */
    platform?: 'macos' | 'windows';
    /** Where you are, in the middle: the server, or a page such as "Direct Messages". Hidden when `tabs` is set. */
    title?: string;
    /** An icon before the title, such as `clyde` for Direct Messages. Without one, the title is a server. */
    icon?: IconName;
    /** The picture of the server. Without one, its initials are drawn. Not used with `icon`. */
    iconUrl?: string;
    /** The height: 24, 32 or 40 pixels. Use `sm` for small windows beside the main one, and `lg` with tabs. */
    size?: keyof typeof SIZES;
    /** A TitleBarHistory, on the left. */
    history?: ReactNode;
    /** A ChannelTabBar in place of the title. */
    tabs?: ReactNode;
    /** Called by the three buttons of Windows, and with `maximize` by a double click on the bar. macOS draws its own dots, so they call nothing. */
    onWindowAction?: (action: WindowAction) => void;
    /** TitleBarButtons, on the right. */
    children?: ReactNode;
}
type WindowAction = 'minimize' | 'maximize' | 'close';
declare const SIZES: {
    readonly sm: "h-6";
    readonly md: "h-8";
    readonly lg: "h-10";
};
export declare function TitleBar({ platform, title, icon, iconUrl, size, history, tabs, onWindowAction, className, children, ...props }: TitleBarProps): import("react").JSX.Element;
export interface TitleBarHistoryProps {
    /** Which keys the tooltips show. Use the same value as in the TitleBar. */
    platform?: 'macos' | 'windows';
    /** Set it to false to fade the back arrow. It cannot be clicked then. */
    canGoBack?: boolean;
    /** Makes the forward arrow clickable. */
    canGoForward?: boolean;
    /** Called by the back arrow. */
    onBack?: () => void;
    /** Called by the forward arrow. */
    onForward?: () => void;
    /** Called by the search button, shown only when this is set. Discord shows it beside channel tabs. */
    onSearch?: () => void;
}
export declare function TitleBarHistory({ platform, canGoBack, canGoForward, onBack, onForward, onSearch }: TitleBarHistoryProps): import("react").JSX.Element;
export interface TitleBarButtonProps extends ComponentProps<'button'> {
    /** The picture on the button: `inbox`, `circle-question` for Help or `download` for an update. */
    icon: IconName;
    /** The tooltip and accessible name. */
    label: string;
    /** Turns the icon green, for an update that is ready. */
    variant?: 'success';
    /** What the button opens is open. The icon gets brighter. */
    selected?: boolean;
    /** Draws a dot on the icon, for something new. */
    unread?: boolean;
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
}
export declare function TitleBarButton({ icon, label, variant, selected, unread, hovered, className, ...props }: TitleBarButtonProps): import("react").JSX.Element;
export {};
