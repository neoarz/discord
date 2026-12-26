import { Chat, ChatBar, ChatUnreadBar } from '#components/chat';
import { ChatBox } from '#components/chat-box';
import { Message } from '#components/message';

const NEO = { name: 'neo', avatar: '/avatars/neo.webp' };
const SAM = { name: 'sam', avatar: '/avatars/1.png' };

export default function ChatBars() {
  return (
    <div className="w-[600px] flex flex-col gap-4">
      <Chat className="h-65" chatBox={<ChatBox />} bars={<><ChatUnreadBar messageCount={50} estimated since="8:12 PM on December 24, 2026" /><ChatBar /></>}>
        <Message className="mb-14" user={NEO} time="7:58 PM" content="The new map is out" />
      </Chat>
      <Chat className="h-40" bars={<ChatBar type="reply" />}>
        <Message className="mb-14" user={SAM} time="7:59 PM" content="We should try it on Friday" />
      </Chat>
      <Chat className="h-50" bars={<ChatBar type="error" />}>
        <Message className="mb-26" user={NEO} time="8:04 PM" content="It is larger than the old one" />
      </Chat>
      <Chat className="h-50" bars={<ChatBar type="error" loading />}>
        <Message className="mb-26" user={SAM} time="8:05 PM" content="and the river is gone" />
      </Chat>
    </div>
  );
}
