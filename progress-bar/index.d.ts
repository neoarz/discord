import type { ComponentProps } from 'react';
declare const SIZES: {
    readonly xs: "h-0.5 rounded-[2px]";
    readonly sm: "h-1 rounded-[3px]";
    readonly md: "h-1.5 rounded-[3px]";
    readonly lg: "h-2 rounded-[4px]";
};
export interface ProgressBarProps extends Omit<ComponentProps<'div'>, 'children'> {
    /** How much is done, from 0 to 100. */
    value?: number;
    /** Moves a bar across the track again and again, for when you do not know how long it takes. `value` is then ignored. */
    indeterminate?: boolean;
    /** Its height: 2, 4, 6 or 8 pixels. */
    size?: keyof typeof SIZES;
    /** Any CSS color for the filled part, or a gradient such as `linear-gradient(to right, #45366e, #9b59b6)`. */
    color?: string;
    /** Any CSS color for the part that is still empty. */
    trackColor?: string;
    /** What is in progress, such as "Uploading". It is only read by screen readers. */
    label: string;
}
export declare function ProgressBar({ value, indeterminate, size, color, trackColor, label, className, style, ...props }: ProgressBarProps): import("react").JSX.Element;
export {};
