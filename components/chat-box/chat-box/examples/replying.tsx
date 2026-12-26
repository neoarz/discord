import { ChatBox, ChatBoxBar, ChatBoxReplyBar } from '#components/chat-box';

const NEO = { name: 'neo', avatar: '/avatars/neo.webp', color: '#e67e22' };
const SAM = { name: 'sam', avatar: '/avatars/1.png' };

export default function ChatBoxReplying() {
  return (
    <div className="w-[560px] py-4">
      <ChatBox bars={<ChatBoxReplyBar user={NEO} mention />} defaultValue="count me in" />
      <ChatBox bars={<ChatBoxReplyBar user={NEO} mention={false} chainLength={3} />} />
      <ChatBox placeholder="Message @sam" bars={<ChatBoxReplyBar user={SAM} />} />
      <ChatBox bars={<ChatBoxBar>Scheduling message for Friday, March 6 at 8:00 PM</ChatBoxBar>} defaultValue="Game night starts now!" />
    </div>
  );
}
