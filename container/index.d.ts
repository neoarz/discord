import { type ComponentProps } from 'react';
export interface ContainerProps extends ComponentProps<'div'> {
    /** Any CSS color for the bar on the left edge. Without it there is no bar. */
    accentColor?: string;
    /** Blurs everything inside until it is clicked. */
    spoiler?: boolean;
}
export declare function Container({ accentColor, spoiler, className, children, ...props }: ContainerProps): import("react").JSX.Element | null;
