import type { ReactNode } from 'react';
import { type IconName } from '../icon/index.js';
export interface ChatBoxNoticeProps {
    /** A red icon at the start. */
    icon?: IconName;
    /** The URL of a picture in place of the icon, 80 by 40 pixels. */
    image?: string;
    /** The width and height of the icon in pixels. */
    iconSize?: 24 | 32;
    /** The bold line that says what is wrong. */
    title: string;
    /** A smaller line below the title that says what to do. */
    description?: ReactNode;
    /** Buttons or text at the end. */
    children?: ReactNode;
    /** Classes for the outside. */
    className?: string;
}
export declare function ChatBoxNotice({ icon, image, iconSize, title, description, children, className }: ChatBoxNoticeProps): import("react").JSX.Element;
export interface ChatBoxTimeoutNoticeProps {
    /** The time left as you want it written, such as `00h 09m 12s`. It does not count down. */
    remaining: string;
    /** Called by the link at the end of the text. */
    onLearnMore?: () => void;
}
export declare function ChatBoxTimeoutNotice({ remaining, onLearnMore }: ChatBoxTimeoutNoticeProps): import("react").JSX.Element;
export interface ChatBoxTimeoutCardProps {
    /** The name of the server that stopped you. */
    server: string;
    /** Classes for the outside. Discord puts the card above the box, 16 from the left and 84 from the bottom. */
    className?: string;
    /** Called by the Okay button. The card stays until you remove it. */
    onClose?: () => void;
}
export declare function ChatBoxTimeoutCard({ server, className, onClose }: ChatBoxTimeoutCardProps): import("react").JSX.Element;
export interface ChatBoxRequestNoticeProps {
    /** The button that shows moving dots. Both are disabled meanwhile. */
    loading?: 'accept' | 'decline';
    /** Called by the Accept DM button. */
    onAccept?: () => void;
    /** Called by the Decline button. */
    onDecline?: () => void;
}
export declare function ChatBoxRequestNotice({ loading, onAccept, onDecline }: ChatBoxRequestNoticeProps): import("react").JSX.Element;
export declare function ChatBoxPlaceholder(): import("react").JSX.Element;
