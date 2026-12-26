import { SystemMessageGiftCard } from '#components/system-message';

export default function SystemMessageGift() {
  return (
    <div className="w-[560px] pb-4">
      <SystemMessageGiftCard user={{ name: 'neo', avatar: '/avatars/neo.webp' }} avatar="/avatars/1.png" years={3} />
    </div>
  );
}
