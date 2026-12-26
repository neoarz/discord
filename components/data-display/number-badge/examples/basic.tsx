import { NumberBadge, NumberBadgeIcon } from '#components/number-badge';

export default function NumberBadgeBasic() {
  return (
    <div className="w-[240px] py-4 flex gap-3 px-4">
      <NumberBadge count={1} />
      <NumberBadge count={42} />
      <NumberBadge count={128} />
      <NumberBadge count={1250} />
      <NumberBadge count={24000} />
      <NumberBadgeIcon icon="checkmark-large" className="bg-dc-status-positive-background" />
    </div>
  );
}
