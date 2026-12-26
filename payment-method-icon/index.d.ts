import type { ComponentProps } from 'react';
/** `payment-request` is a wallet of the browser. */
export declare const PAYMENT_METHOD_ICON_TYPES: readonly ["visa", "mastercard", "amex", "discover", "paypal", "venmo", "cash-app", "apple-pay", "google-pay", "payment-request", "klarna", "bancontact", "eps", "gcash", "giropay", "gopay", "grabpay", "ideal", "kakaopay", "momo", "paysafecard", "przelewy24", "bank", "gift-card", "pix", "unknown"];
export type PaymentMethodIconType = (typeof PAYMENT_METHOD_ICON_TYPES)[number];
declare const SIZES: {
    readonly sm: "h-[22px] w-8";
    readonly md: "h-11 w-16";
    readonly lg: "h-[66px] w-24";
    readonly xl: "h-[88px] w-32";
};
export interface PaymentMethodIconProps extends Omit<ComponentProps<'span'>, 'children'> {
    /** The way to pay, which decides the picture. */
    type: PaymentMethodIconType;
    /** Shows the back of a card, as while the security code is typed. Has no effect on `bank`, `gift-card`, `pix` and `ideal`. */
    flipped?: boolean;
    /** Its size: 32 by 22, 64 by 44, 96 by 66 or 128 by 88 pixels. `bank`, `gift-card`, `pix` and `ideal` always keep their own. */
    size?: keyof typeof SIZES;
}
export declare function PaymentMethodIcon({ type, flipped, size, className, ...props }: PaymentMethodIconProps): import("react").JSX.Element;
export {};
