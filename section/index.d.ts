import { type ReactNode } from 'react';
export interface SectionProps {
    /** The text, in Discord Markdown. Give a list to draw several texts below each other. */
    children: string | readonly string[];
    /** A Button or a Thumbnail, on the right. */
    accessory?: ReactNode;
    /** A Thumbnail on the left. */
    leading?: ReactNode;
    /** Classes for the outer box. */
    className?: string;
}
export declare function Section({ children, accessory, leading, className }: SectionProps): import("react").JSX.Element;
