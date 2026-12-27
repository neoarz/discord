import { Button } from '#components/button';
import { Chat, ChatStart } from '#components/chat';

const EDIT = <Button variant="secondary" size="sm" icon="pencil">Edit Channel</Button>;

export default function ChatWelcome() {
  return (
    <div className="w-[600px]">
      <Chat>
        <ChatStart title="Welcome to #general!" actions={EDIT}>This is the start of the #general channel. Talk about anything</ChatStart>
        <ChatStart title="Welcome to #planning!" icon="text-lock" actions={<><Button variant="secondary" size="sm" icon="group">Add members or roles</Button>{EDIT}</>}>This is the start of the #planning <strong>private</strong> channel.</ChatStart>
        <ChatStart type="thread" title="Snacks for Friday" icon="thread">Started by <strong className="font-semibold text-dc-text-strong">sam</strong></ChatStart>
        <ChatStart title="neo" subtitle="neoarz" avatar="/avatars/neo.webp" actions={<><span className="text-[14px]/[18px]">No servers in common</span><span className="size-1 rounded-full bg-dc-text-muted" /><Button variant="primary" size="sm">Add Friend</Button><Button variant="secondary" size="sm">Block</Button></>}>
          This is the beginning of your direct message history with <strong className="font-semibold">neo</strong>.
        </ChatStart>
      </Chat>
    </div>
  );
}
