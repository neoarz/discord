import type { ReactNode } from 'react';
import { type IconName } from '../icon/index.js';
export interface ChatStartProps {
    /** The large heading, such as `Welcome to #general!`, or the name of a person. */
    title: string;
    /** The icon in the circle, such as `text`, `text-lock` or `chat`. Not shown with an `avatar`. */
    icon?: IconName;
    /** The URL of a round picture of the person or group, in place of the icon. */
    avatar?: string;
    /** A smaller heading below the title, for the username of a person. */
    subtitle?: string;
    /** `thread` has a smaller icon on a stronger circle. `group` leaves more space before the actions. */
    type?: 'channel' | 'thread' | 'group';
    /** Buttons below the text, such as Edit Channel. */
    actions?: ReactNode;
    /** The sentence below the heading. */
    children?: ReactNode;
    /** Classes for the outer box. */
    className?: string;
}
export declare function ChatStart({ title, icon, avatar, subtitle, type, actions, children, className }: ChatStartProps): import("react").JSX.Element;
