import type { ComponentProps } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import { PaymentCardDrawing } from './payment-method-icon-drawing';
import { PAYMENT_METHOD_IMAGES } from './payment-method-icon-images';

/** `payment-request` is a wallet of the browser. */
export const PAYMENT_METHOD_ICON_TYPES = [
  'visa', 'mastercard', 'amex', 'discover', 'paypal', 'venmo', 'cash-app', 'apple-pay', 'google-pay', 'payment-request',
  'klarna', 'bancontact', 'eps', 'gcash', 'giropay', 'gopay', 'grabpay', 'ideal', 'kakaopay', 'momo', 'paysafecard', 'przelewy24', 'bank', 'gift-card', 'pix', 'unknown',
] as const;
export type PaymentMethodIconType = (typeof PAYMENT_METHOD_ICON_TYPES)[number];

const LIGHT_IMAGES: Partial<Record<PaymentMethodIconType, string>> = {
  'apple-pay': PAYMENT_METHOD_IMAGES['apple-pay-light'],
  venmo: PAYMENT_METHOD_IMAGES['venmo-light'],
};

const SIZES = { sm: 'h-[22px] w-8', md: 'h-11 w-16', lg: 'h-[66px] w-24', xl: 'h-[88px] w-32' } as const;

export interface PaymentMethodIconProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** The way to pay, which decides the picture. */
  type: PaymentMethodIconType;
  /** Shows the back of a card, as while the security code is typed. Has no effect on `bank`, `gift-card`, `pix` and `ideal`. */
  flipped?: boolean;
  /** Its size: 32 by 22, 64 by 44, 96 by 66 or 128 by 88 pixels. `bank`, `gift-card`, `pix` and `ideal` always keep their own. */
  size?: keyof typeof SIZES;
}

export function PaymentMethodIcon({ type, flipped, size = 'sm', className, ...props }: PaymentMethodIconProps) {
  if (type === 'bank') return <span aria-hidden className={cn('block shrink-0 text-dc-interactive-icon', className)} {...props}><Icon name="bank" /></span>;
  if (type === 'gift-card' || type === 'pix' || type === 'ideal') return <span aria-hidden className={cn('block size-8 shrink-0', className)} {...props}><PaymentCardDrawing type={type} /></span>;
  const lightImage = LIGHT_IMAGES[type];
  return (
    <span aria-hidden className={cn('relative block shrink-0 transform-3d shadow-[0_1px_3px_rgb(0_0_0/0.08)] *:absolute *:inset-0 *:size-full *:backface-hidden motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-in-out', flipped && '[transform:rotateY(180deg)]', SIZES[size], className)} {...props}>
      <img className={cn('rounded-[2px]', lightImage && 'dc-light:hidden')} src={PAYMENT_METHOD_IMAGES[type]} alt="" />
      {lightImage && <img className="hidden rounded-[2px] dc-light:block" src={lightImage} alt="" />}
      <img className="[transform:rotateY(180deg)]" src={PAYMENT_METHOD_IMAGES.back} alt="" />
    </span>
  );
}
