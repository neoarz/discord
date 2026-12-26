import amex from '#assets/payment-methods/amex.svg';
import applePayLight from '#assets/payment-methods/apple-pay-light.svg';
import applePay from '#assets/payment-methods/apple-pay.svg';
import back from '#assets/payment-methods/back.svg';
import bancontact from '#assets/payment-methods/bancontact.svg';
import cashApp from '#assets/payment-methods/cash-app.svg';
import discover from '#assets/payment-methods/discover.svg';
import eps from '#assets/payment-methods/eps.svg';
import gcash from '#assets/payment-methods/gcash.svg';
import giropay from '#assets/payment-methods/giropay.svg';
import googlePay from '#assets/payment-methods/google-pay.svg';
import gopay from '#assets/payment-methods/gopay.svg';
import grabpay from '#assets/payment-methods/grabpay.svg';
import ideal from '#assets/payment-methods/ideal.svg';
import kakaopay from '#assets/payment-methods/kakaopay.svg';
import klarna from '#assets/payment-methods/klarna.svg';
import mastercard from '#assets/payment-methods/mastercard.svg';
import momo from '#assets/payment-methods/momo.svg';
import paymentRequest from '#assets/payment-methods/payment-request.svg';
import paypal from '#assets/payment-methods/paypal.svg';
import paysafecard from '#assets/payment-methods/paysafecard.svg';
import przelewy24 from '#assets/payment-methods/przelewy24.svg';
import unknown from '#assets/payment-methods/unknown.svg';
import venmoLight from '#assets/payment-methods/venmo-light.svg';
import venmo from '#assets/payment-methods/venmo.svg';
import visa from '#assets/payment-methods/visa.svg';

export const PAYMENT_METHOD_IMAGES = {
  amex,
  'apple-pay-light': applePayLight,
  'apple-pay': applePay,
  back,
  bancontact,
  'cash-app': cashApp,
  discover,
  eps,
  gcash,
  giropay,
  'google-pay': googlePay,
  gopay,
  grabpay,
  ideal,
  kakaopay,
  klarna,
  mastercard,
  momo,
  'payment-request': paymentRequest,
  paypal,
  paysafecard,
  przelewy24,
  unknown,
  'venmo-light': venmoLight,
  venmo,
  visa,
} as const;
