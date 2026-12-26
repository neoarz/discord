import { Message, MessageForward } from '#components/message';
import { Poll } from '#components/poll';

const sam = { name: 'sam', avatar: '/avatars/1.png' };

export default function PollReadOnly() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={sam} time="11:52 AM">
        <MessageForward>
          <Poll question="Which game on Friday?" readOnly answers={[{ text: 'Minecraft', emoji: '⛏️' }, { text: 'Mario Kart', emoji: '🏎️' }]} />
        </MessageForward>
      </Message>
    </div>
  );
}
