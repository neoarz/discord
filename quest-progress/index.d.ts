import type { ComponentProps } from 'react';
export interface QuestProgressProps extends ComponentProps<'div'> {
    /** How much of the ring is green, from 0 to 100. */
    value: number;
    /** The width and height in pixels, with the ring. */
    size?: number;
    /** The width of the ring in pixels. */
    strokeWidth?: number;
    /** Draws a lighter track, and a green line with round ends that glows. */
    glow?: boolean;
    /** Covers the middle, such as "42%". Hidden once `value` is 100. */
    text?: string;
}
/** The green ring around the reward of a quest. A QuestReward goes into it. */
export declare function QuestProgress({ value, size, strokeWidth, glow, text, className, style, children, ...props }: QuestProgressProps): import("react").JSX.Element;
