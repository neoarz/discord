import { Message } from '#components/message';
import { ThreadPreview } from '#components/thread-preview';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };
const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function ThreadPreviewStates() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={sam} time="11:40 AM" content="Questions about the new rules?">
        <ThreadPreview name="Questions" messageCount={0} />
      </Message>
      <Message user={sam} time="11:42 AM" content="Maps we could play next">
        <ThreadPreview name="Maps" messageCount={12} time="3d ago" />
      </Message>
      <Message user={sam} time="11:43 AM" content="Pictures of the board">
        <ThreadPreview name="Pictures" messageCount={4} lastMessage={{ user: bored, time: '5m ago' }} />
      </Message>
      <Message user={sam} time="11:45 AM" content="Everything about the tournament goes in here.">
        <ThreadPreview name="A long name that is cut off because it does not fit beside the count" messageCount="50+" lastMessage={{ user: bored, text: 'The bracket is up: **round one** starts at `7 PM`. See the [rules](https://example.com/rules) before you play.', time: '1h ago' }} />
      </Message>
    </div>
  );
}
