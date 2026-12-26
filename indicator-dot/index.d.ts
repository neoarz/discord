import type { ComponentProps } from 'react';
declare const VARIANTS: {
    readonly primary: "bg-dc-badge-primary-background";
    readonly notification: "bg-dc-badge-notification-background";
    readonly neutral: "bg-dc-icon-strong";
    readonly active: "bg-dc-status-positive";
};
declare const SIZES: {
    readonly xs: "size-1";
    readonly sm: "size-1.5";
    readonly md: "size-2";
    readonly lg: "size-2.5";
};
export interface IndicatorDotProps extends Omit<ComponentProps<'span'>, 'children'> {
    /** The color: blue for something new, red for a notification, the color of the icons, or green for something that is active. */
    variant?: keyof typeof VARIANTS;
    /** Its width and height: 4, 6, 8 or 10 pixels. */
    size?: keyof typeof SIZES;
    /** Draws a ring in the color of the sidebar around it, so that it stands out from the icon under it. */
    cutout?: boolean;
}
/** Give it an `aria-label` when nothing beside it says the same. */
export declare function IndicatorDot({ variant, size, cutout, className, ...props }: IndicatorDotProps): import("react").JSX.Element;
export {};
