export interface SeparatorProps {
    /** `lg` adds 8 pixels above and below. */
    spacing?: 'sm' | 'lg';
    /** Draws the line. Set it to false to keep only the space. */
    divider?: boolean;
    /** Classes for the line. */
    className?: string;
}
export declare function Separator({ spacing, divider, className }: SeparatorProps): import("react").JSX.Element;
