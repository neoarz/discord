import { Message } from '#components/message';
import { Poll } from '#components/poll';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function PollVoting() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={neo} time="11:38 AM">
        <Poll question="Which game on Friday?" answers={[{ text: 'Minecraft', emoji: '⛏️', selected: true }, { text: 'Mario Kart', emoji: '🏎️' }]} />
      </Message>
    </div>
  );
}
