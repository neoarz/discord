import { type ComponentProps, type ReactNode } from 'react';
import { type IconName } from '../icon/index.js';
declare const STATES: {
    readonly owned: "Acquired";
    readonly 'bundle-owned': "Bundle unavailable";
    readonly unavailable: "Not Available";
    readonly free: "Free";
    readonly nitro: "Included with Nitro";
};
export interface ProductCardPriceProps {
    /** The price with its currency, such as `$4.99`. */
    price?: string;
    /** The price before a discount, crossed out. */
    fullPrice?: string;
    /** Percent off, in green behind the price, with the Nitro wheel before it. It is not drawn below 5 or together with `fullPrice`. */
    discount?: number;
    /** The membership behind the discount. Xbox Game Pass uses a tag in place of the Nitro wheel. */
    discountSource?: 'nitro' | 'xbox';
    /** Draws the Nitro wheel before the price, for the price Nitro members pay. With `state="nitro"` it says you have Nitro, so the button does not ask you to get it. */
    nitro?: boolean;
    /** The price in Orbs. It is drawn in place of `price`. */
    orbPrice?: number;
    /** Draws the price in gray, when you do not have enough Orbs. */
    insufficientOrbs?: boolean;
    /** Puts `fullPrice` above the price in place of before it. */
    stacked?: boolean;
    /** Draws a text in place of the price, such as "Acquired" for `owned`. */
    state?: keyof typeof STATES;
    /** Classes for the price. */
    className?: string;
}
export declare function ProductCardPrice({ price, fullPrice, discount, discountSource, nitro, orbPrice, insufficientOrbs, stacked, state, className }: ProductCardPriceProps): import("react").JSX.Element;
export interface ProductCardVariant {
    /** The name of the color, read by screen readers. Every variant needs a different one. */
    readonly label: string;
    /** Any CSS color. */
    readonly color: string;
    /** Draws a check in the circle. */
    readonly owned?: boolean;
    /** The price and availability of this color, in place of the card's price. */
    readonly offer?: Omit<ProductCardPriceProps, 'stacked' | 'className'>;
    /** Starts this color with a filled heart. */
    readonly wishlisted?: boolean;
    /** Overrides the automatic check color for hex colors. True draws it in black. */
    readonly light?: boolean;
}
export interface ProductCardVariantsProps {
    /** The colors, one circle for each. */
    variants: readonly ProductCardVariant[];
    /** The label of the color with a ring, when you keep it yourself. Without it, the first unowned color has the ring, or the first color if you own them all. */
    selected?: string;
    /** Draws them small and close together until you point at the card. */
    collapsed?: boolean;
    /** The most circles to draw. When there are more colors, the last circle is a plus. Without it, every color is drawn. */
    maxVisible?: number;
    /** Called with the label of the color you click. */
    onSelect?: (label: string) => void;
    /** Called with the label of the color under the pointer, and with nothing when the pointer leaves it. */
    onPreview?: (label?: string) => void;
    /** Called by the plus. */
    onMore?: () => void;
}
export declare function ProductCardVariants({ variants, selected, collapsed, maxVisible, onSelect, onPreview, onMore }: ProductCardVariantsProps): import("react").JSX.Element;
export interface ProductCardProps extends Omit<ProductCardPriceProps, 'stacked' | 'className'> {
    /** The name of the product. It is cut off when it does not fit. */
    name: string;
    /** A badge in the top corner, such as `New`, `3 days left` or `Orbs Exclusive`. */
    badge?: string;
    /** An icon before the text of the badge. */
    badgeIcon?: IconName;
    /** The colors it comes in, as circles at the right. From five on, three and a plus are drawn. */
    variants?: readonly ProductCardVariant[];
    /** The label of the color with a ring, when you keep it yourself. Without it, the first unowned color has the ring, or the first color if you own them all. */
    selectedVariant?: string;
    /** For a preview that fills the card: the preview stays still when you point at the card, and the text stands on a fade. */
    bundle?: boolean;
    /** The number before a bundle name, such as "3pc". */
    itemCount?: number;
    /** Starts with the heart filled. An empty heart is shown only while you point at the card. */
    wishlisted?: boolean;
    /** Set it to `false` for a gray heart, for a product that cannot be on a wishlist. */
    wishlistable?: boolean;
    /** Wait for a wishlist change to finish before accepting another click. */
    wishlistBusy?: boolean;
    /** Set this to false for an acquired bundle that needs Edit User Profile instead of Use Now. */
    canUseNow?: boolean;
    /** Shows a spinner on the main button. */
    loading?: boolean;
    /** Prevents a click on the main button while another claim is in progress. */
    disabled?: boolean;
    /** The text of the button. Without it, the button writes its own, such as "Buy for $4.99". */
    buttonLabel?: string;
    /** Shows the gift button. A product that costs only Orbs, is free or comes with Nitro never has one. */
    giftable?: boolean;
    /** Draw the hover state, for screenshots. */
    hovered?: boolean;
    /** Classes for the card. */
    className?: string;
    /** The preview in the middle. An `img` with `absolute inset-0` fills the card. */
    children: ReactNode;
    /** Called by the main button with the selected color. Defaults to onClick. */
    onAction?: (variant?: string) => void;
    /** Opens details from the card or the plus after the colors. */
    onClick?: () => void;
    /** Called with the label of the color you click. Change the preview to it. */
    onSelectVariant?: (label: string) => void;
    /** Called with the label of the color under the pointer, and with nothing when the pointer leaves it. Show that color until then. */
    onPreviewVariant?: (label?: string) => void;
    /** Called by the heart, with `true` when it is filled now. */
    onWishlist?: (wishlisted: boolean) => void;
    /** Called by the gift button. */
    onGift?: () => void;
}
export declare function ProductCard({ name, badge, badgeIcon, variants, selectedVariant, bundle, itemCount, wishlisted, wishlistable, wishlistBusy, canUseNow, loading, disabled, buttonLabel, giftable, hovered, className, children, onClick, onAction, onSelectVariant, onPreviewVariant, onWishlist, onGift, ...basePrice }: ProductCardProps): import("react").JSX.Element;
export declare function ProductCardSkeleton({ className, ...props }: ComponentProps<'div'>): import("react").JSX.Element;
export interface ProductCardActionProps extends Pick<ProductCardPriceProps, 'price' | 'orbPrice' | 'insufficientOrbs' | 'state' | 'nitro'> {
    /** Set this to false to edit the profile instead of applying an acquired item. */
    canUseNow?: boolean;
    /** Your own text, in place of the one it writes from the price. */
    label?: string;
}
export declare function ProductCardAction(props: ProductCardActionProps): string | import("react").JSX.Element;
export {};
