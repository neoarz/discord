import { type ComponentProps } from 'react';
declare const SIZES: {
    readonly xs: {
        readonly box: "size-6 rounded-[6px]";
        readonly icon: 12;
    };
    readonly sm: {
        readonly box: "size-8";
        readonly icon: 16;
    };
    readonly md: {
        readonly box: "size-10";
        readonly icon: 20;
    };
};
declare const VARIANTS: {
    readonly overlay: "border-dc-border-muted bg-dc-control-overlay-secondary-background text-white backdrop-blur-[10px] not-aria-disabled:hover:bg-dc-control-overlay-secondary-background-hover not-aria-disabled:active:bg-dc-control-overlay-secondary-background-active";
    readonly card: "border-dc-border-muted bg-dc-control-overlay-secondary-background text-dc-icon-strong backdrop-blur-[10px] not-aria-disabled:hover:bg-dc-control-overlay-secondary-background-hover not-aria-disabled:active:bg-dc-control-overlay-secondary-background-active dc-light:border-dc-border-subtle dc-light:bg-dc-primary-100/66 dc-light:not-aria-disabled:hover:bg-dc-primary-100 dc-light:not-aria-disabled:active:bg-dc-primary-100/52";
    readonly secondary: "border-dc-control-secondary-border bg-dc-control-secondary-background text-dc-icon-strong backdrop-blur-[10px] not-aria-disabled:hover:bg-dc-control-secondary-background-hover not-aria-disabled:active:bg-dc-control-secondary-background-active";
};
export interface WishlistButtonProps extends Omit<ComponentProps<'button'>, 'children' | 'onChange'> {
    /** Fills the heart, when you keep this yourself. Change it in `onChange`. */
    selected?: boolean;
    /** Starts with the heart filled. A click fills or empties it. */
    defaultSelected?: boolean;
    /** Called by a click, with `true` when the heart is filled now. */
    onChange?: (selected: boolean) => void;
    /** Shows a longer tooltip that explains the wishlist, until the heart is filled. */
    firstTime?: boolean;
    /** Its width and height: 24, 32 or 40 pixels. */
    size?: keyof typeof SIZES;
    /** The background. `card` and `overlay` go on top of a picture, and `overlay` looks the same in a light theme. `secondary` is for the page itself. */
    variant?: keyof typeof VARIANTS;
}
export declare function WishlistButton({ selected, defaultSelected, onChange, firstTime, size, variant, disabled, className, onClick, ...props }: WishlistButtonProps): import("react").JSX.Element;
export {};
