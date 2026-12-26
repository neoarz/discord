import { PaymentMethodIcon } from '#components/payment-method-icon';

export default function PaymentMethodIconSizes() {
  return (
    <div className="flex w-fit items-end gap-4 p-4">
      <PaymentMethodIcon type="visa" size="sm" />
      <PaymentMethodIcon type="visa" size="md" />
      <PaymentMethodIcon type="visa" size="lg" />
      <PaymentMethodIcon type="visa" size="xl" />
    </div>
  );
}
