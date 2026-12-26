import { Message } from '#components/message';
import { Poll } from '#components/poll';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function PollResults() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={neo} time="11:38 AM">
        <Poll question="Which game on Friday?" defaultState="closed" answers={[{ text: 'Minecraft', voteCount: 12, userNames: ['neo', 'sam'], selected: true }, { text: 'Mario Kart', voteCount: 5, userNames: ['alex'] }]} />
      </Message>
    </div>
  );
}
