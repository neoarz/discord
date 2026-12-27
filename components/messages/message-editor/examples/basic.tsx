import { Message } from '#components/message';
import { MessageEditor } from '#components/message-editor';

const NEO = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function MessageEditorBasic() {
  return (
    <div className="w-[560px] pb-4 pb-4">
      <Message user={NEO} time="8:12 PM" editor={<MessageEditor autoFocus={false} defaultValue="We play on Friday at eight, not on Saturday" />} />
    </div>
  );
}
