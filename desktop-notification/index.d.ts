import type { ComponentProps, ReactNode } from 'react';
export interface DesktopNotificationProps extends Omit<ComponentProps<'div'>, 'title'> {
    /** The system that draws the box. */
    platform?: 'macos' | 'windows';
    /** Who wrote it and where, such as "sam (#general, Chat)". One line, cut off when it is too long. */
    title: string;
    /** The round picture of the person. macOS puts a small Discord icon on its corner. Without one, macOS draws the Discord icon in its place. */
    avatar?: string;
    /** When it arrived, such as "5m ago". macOS leaves it out of a new notification and shows it in Notification Center. Not drawn on Windows. */
    time?: string;
    /** The text of the message, up to four lines. */
    children: ReactNode;
}
/** The computer draws this box, not Discord, so its look follows the system and not the theme of Discord. */
export declare function DesktopNotification({ platform, ...props }: DesktopNotificationProps): import("react").JSX.Element;
