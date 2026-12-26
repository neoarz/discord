import { Message } from '#components/message';
import { ThreadPreview } from '#components/thread-preview';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };
const neo = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function ThreadPreviewBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={sam} time="11:40 AM" content="Feedback on the new rules goes here.">
        <ThreadPreview name="New rules" messageCount={8} lastMessage={{ user: neo, text: 'looks good to me', time: '2m ago' }} />
      </Message>
    </div>
  );
}
