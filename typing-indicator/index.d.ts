import { type ReactNode } from 'react';
export interface TypingIndicatorProps {
    /** Who is typing. Up to three names are written out, more become Several people. With no names the line is empty but keeps its height. */
    userNames?: readonly string[];
    /** Drawn at the right end, usually a TypingIndicatorSlowmode. */
    children?: ReactNode;
    /** Classes for the row. */
    className?: string;
}
export declare function TypingIndicator({ userNames, children, className }: TypingIndicatorProps): import("react").JSX.Element;
export interface TypingIndicatorSlowmodeProps {
    /** How often members can write, such as `10 seconds`. It is only in the tooltip. */
    interval: string;
    /** The time until you can write again, such as `0:07`. It does not count down. Without it the line says that slowmode is enabled. */
    remaining?: string;
    /** Says Slowmode Immune in place of the time, for a member who does not have to wait. */
    immune?: boolean;
    /** Makes the text red, as after pressing Enter too early. */
    emphasized?: boolean;
}
export declare function TypingIndicatorSlowmode({ interval, remaining, immune, emphasized }: TypingIndicatorSlowmodeProps): import("react").JSX.Element;
export interface TypingIndicatorTextProps {
    /** Who is typing. With no names nothing is drawn. */
    userNames: readonly string[];
}
export declare function TypingIndicatorText({ userNames }: TypingIndicatorTextProps): import("react").JSX.Element | null;
