import { type ComponentProps } from 'react';
import { type VariantProps } from 'class-variance-authority';
import { type IconName } from '../icon/index.js';
export declare const buttonVariants: (props?: ({
    variant?: "link" | "primary" | "secondary" | "success" | "danger" | "danger-secondary" | "overlay-primary" | "overlay-secondary" | "expressive" | "color-mix" | null | undefined;
    size?: "md" | "xs" | "sm" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare const ICON_SIZES: {
    readonly xs: 12;
    readonly sm: 16;
    readonly md: 20;
};
export declare function ButtonAppDots(): import("react").JSX.Element;
export interface ButtonProps extends ComponentProps<'button'> {
    /** The color, chosen by what the button does. */
    variant?: VariantProps<typeof buttonVariants>['variant'];
    /** Its height is 24, 32 or 40 pixels. A color-mix button is 2 pixels shorter. */
    size?: keyof typeof ICON_SIZES;
    /** An emoji before the text, or the URL of a custom one. */
    emoji?: string;
    /** An icon beside the text. Without text, the button becomes a square. */
    icon?: IconName;
    /** The side of the text the icon is on. */
    iconPosition?: 'start' | 'end';
    /** The tooltip and accessible name of a button that is only an icon. */
    label?: string;
    /** Shows moving dots in place of the content. It cannot be clicked. */
    loading?: boolean;
    /** Fills the width, shared with other buttons beside it. An icon button keeps its size. */
    fullWidth?: boolean;
    /** Draws round ends, or a circle around an icon. */
    rounded?: boolean;
}
export declare function Button({ variant, size, emoji, icon, iconPosition, label, loading, fullWidth, rounded, className, children, onFocus, ...props }: ButtonProps): import("react").JSX.Element;
export {};
