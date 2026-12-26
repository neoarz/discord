'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { PaymentCardDrawing } from './payment-method-icon-drawing.js';
import { PAYMENT_METHOD_IMAGES } from './payment-method-icon-images.js';
/** `payment-request` is a wallet of the browser. */
export const PAYMENT_METHOD_ICON_TYPES = [
    'visa', 'mastercard', 'amex', 'discover', 'paypal', 'venmo', 'cash-app', 'apple-pay', 'google-pay', 'payment-request',
    'klarna', 'bancontact', 'eps', 'gcash', 'giropay', 'gopay', 'grabpay', 'ideal', 'kakaopay', 'momo', 'paysafecard', 'przelewy24', 'bank', 'gift-card', 'pix', 'unknown',
];
const LIGHT_IMAGES = {
    'apple-pay': PAYMENT_METHOD_IMAGES['apple-pay-light'],
    venmo: PAYMENT_METHOD_IMAGES['venmo-light'],
};
const SIZES = { sm: 'h-[22px] w-8', md: 'h-11 w-16', lg: 'h-[66px] w-24', xl: 'h-[88px] w-32' };
export function PaymentMethodIcon({ type, flipped, size = 'sm', className, ...props }) {
    if (type === 'bank')
        return _jsx("span", { "aria-hidden": true, className: cn('block shrink-0 text-dc-interactive-icon', className), ...props, children: _jsx(Icon, { name: "bank" }) });
    if (type === 'gift-card' || type === 'pix' || type === 'ideal')
        return _jsx("span", { "aria-hidden": true, className: cn('block size-8 shrink-0', className), ...props, children: _jsx(PaymentCardDrawing, { type: type }) });
    const lightImage = flipped ? undefined : LIGHT_IMAGES[type];
    return (_jsxs("span", { "aria-hidden": true, className: cn('block shrink-0 rounded-[2px] shadow-[0_1px_3px_rgb(0_0_0/0.08)] *:size-full *:rounded-[2px]', SIZES[size], className), ...props, children: [_jsx("img", { className: cn(lightImage && 'dc-light:hidden'), src: PAYMENT_METHOD_IMAGES[flipped ? 'back' : type], alt: "" }), lightImage && _jsx("img", { className: "hidden dc-light:block", src: lightImage, alt: "" })] }));
}
