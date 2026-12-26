import { PAYMENT_METHOD_ICON_TYPES, PaymentMethodIcon } from '#components/payment-method-icon';

export default function PaymentMethodIconBasic() {
  return (
    <div className="grid w-[560px] grid-cols-3 gap-x-4 gap-y-3 p-4 text-[14px]/[20px]">
      {PAYMENT_METHOD_ICON_TYPES.map((type) => <span key={type} className="flex items-center gap-3"><span className="flex w-8 justify-center"><PaymentMethodIcon type={type} /></span>{type}</span>)}
      <span className="flex items-center gap-3"><PaymentMethodIcon type="visa" flipped />visa, flipped</span>
    </div>
  );
}
