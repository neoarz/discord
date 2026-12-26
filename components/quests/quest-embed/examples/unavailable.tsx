import { Message } from '#components/message';
import { QuestEmbedUnavailable as Unavailable } from '#components/quest-embed';

export default function QuestEmbedUnavailable() {
  return (
    <div className="w-[700px] pb-4">
      <Message user={{ name: 'sam', avatar: '/avatars/1.png' }} time="11:38 AM">
        <Unavailable />
      </Message>
    </div>
  );
}
