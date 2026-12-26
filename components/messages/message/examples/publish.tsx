import { Message, MessagePublishHint } from '#components/message';

export default function MessagePublish() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:14 PM" content="The new map is out, and the river is gone"><MessagePublishHint /></Message>
    </div>
  );
}
