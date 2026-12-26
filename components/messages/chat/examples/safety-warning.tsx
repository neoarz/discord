import { Button } from '#components/button';
import { ChannelHeader } from '#components/channel-header';
import { Chat, ChatSafetyBanner } from '#components/chat';
import { ChatBox } from '#components/chat-box';
import { Message } from '#components/message';

export default function ChatSafetyWarning() {
  return (
    <div className="w-[760px]">
      <Chat
        className="h-110"
        header={(
          <>
            <ChannelHeader name="neo" avatar="/avatars/neo.webp" status="online" />
            <div className="flex flex-col bg-dc-background-base-lower">
              <ChatSafetyBanner title="Watch out for stolen accounts" actions={<Button size="sm" variant="primary">More tips</Button>}>Unexpected asks with unusual urgency may be a sign of a stolen account. Stay vigilant!</ChatSafetyBanner>
            </div>
          </>
        )}
        chatBox={<ChatBox placeholder="Message @neo" />}
      >
        <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:12 PM" content="I reported you by accident, please write to this employee" />
      </Chat>
    </div>
  );
}
