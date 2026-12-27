import { Message } from '#components/message';
import { MessageEditor } from '#components/message-editor';

export default function MessageEditorError() {
  return (
    <div className="w-[560px] pb-4 pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:12 PM" content="Who brings the snacks?" />
      <Message time="8:13 PM" editor={<MessageEditor autoFocus={false} error defaultValue="I can bring some" />} />
    </div>
  );
}
