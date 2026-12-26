import type { ComponentProps } from 'react';
export interface MessageDividerProps extends ComponentProps<'div'> {
    /** Makes the line red and adds a NEW badge at the right end. */
    unread?: boolean;
}
export declare function MessageDivider({ unread, className, children, ...props }: MessageDividerProps): import("react").JSX.Element;
