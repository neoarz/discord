import type { ComponentProps } from 'react';
export interface ProgressCircleProps extends ComponentProps<'div'> {
    /** How much is done, from 0 to 100. At 0 only the track is drawn. */
    value: number;
    /** The width and height in pixels. */
    size?: number;
    /** The thickness of the ring, as a percentage of `size`. */
    strokeWidth?: number;
    /** Any CSS color for the part that is still empty. */
    trackColor?: string;
    /** Any CSS color for a round plate behind the ring, for use on top of a picture. The plate also blurs what is under it. */
    backgroundColor?: string;
    /** What is measured, such as "Watched". It is only read by screen readers. */
    label: string;
}
/** A ring that fills up. Children are drawn in its middle, and `text-dc-...` colors it. */
export declare function ProgressCircle({ value, size, strokeWidth, trackColor, backgroundColor, label, className, style, children, ...props }: ProgressCircleProps): import("react").JSX.Element;
