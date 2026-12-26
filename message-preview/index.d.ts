import type { ComponentProps } from 'react';
import { type IconName } from '../icon/index.js';
export interface MessagePreviewProps extends Omit<ComponentProps<'div'>, 'children'> {
    /** Who wrote it. It stands before the text with a colon. */
    userName?: string;
    /** The text, in Discord Markdown. Line breaks become spaces, and the end is cut off when it does not fit. */
    content: string;
    /** A 12 pixel icon for a call or an attachment. */
    icon?: IconName;
    /** The side of the text the icon is on. */
    iconPosition?: 'start' | 'end';
    /** Makes the text and icon green, for a call you can join. */
    variant?: 'positive';
}
export declare function MessagePreview({ userName, content, icon, iconPosition, variant, className, ...props }: MessagePreviewProps): import("react").JSX.Element;
