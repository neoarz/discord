import { MessageDivider } from '#components/message-divider';
import { Message } from '#components/message';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };
const neo = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function MessageDividerBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={sam} time="11:44 PM" content="good night" />
      <MessageDivider>December 25, 2026</MessageDivider>
      <Message user={neo} time="9:02 AM" content="good morning" />
      <MessageDivider unread />
      <Message user={sam} time="9:03 AM" content="hi again" />
    </div>
  );
}
