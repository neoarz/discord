import type { ComponentProps } from 'react';
export interface SkeletonProps extends ComponentProps<'span'> {
    /** The shape: a box with round corners, a circle, or a line of text that is 16 pixels tall. */
    type?: 'box' | 'circle' | 'line';
}
/** A gray shape where content will appear. Size it with `className`. */
export declare function Skeleton({ type, className, ...props }: SkeletonProps): import("react").JSX.Element;
export declare function SkeletonText({ className, ...props }: ComponentProps<'span'>): import("react").JSX.Element;
