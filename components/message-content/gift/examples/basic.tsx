import { Gift } from '#components/gift';
import { Message } from '#components/message';

export default function GiftBasic() {
  return (
    <div className="w-[420px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:14 PM">
        <Gift title="You've been gifted a subscription!" hoursLeft={47} actionLabel="Open Gift"><strong>neo</strong> has gifted you Nitro for <strong>1 month</strong>!</Gift>
      </Message>
      <Message user={{ name: 'sam', avatar: '/avatars/1.png' }} time="8:21 PM">
        <Gift title="You received a gift, but..." state="expired">
          This gift link is no longer active. Don't worry—if the item is still in the sender's inventory, the sender can create a new link to send again.
        </Gift>
      </Message>
    </div>
  );
}
