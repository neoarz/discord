import { Gift, GiftLoading } from '#components/gift';
import { Message } from '#components/message';

export default function GiftStates() {
  return (
    <div className="w-[420px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:14 PM">
        <Gift title="A wild gift appears!" image="/images/games/rocket-league-art.webp" copiesLeft="3 of 10 copies left" hoursLeft={20}>10 copies of Rocket League are up for grabs! Claim your gift before they&apos;re gone!</Gift>
      </Message>
      <Message user={{ name: 'sam', avatar: '/avatars/1.png' }} time="8:16 PM">
        <Gift title="You've been gifted a subscription!" unverified />
      </Message>
      <Message user={{ name: 'alex', avatar: '/avatars/2.png' }} time="8:21 PM"><GiftLoading /></Message>
    </div>
  );
}
