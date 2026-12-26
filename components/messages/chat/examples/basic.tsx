import { ChannelHeader, ChannelHeaderButton } from '#components/channel-header';
import { Chat } from '#components/chat';
import { ChatBox } from '#components/chat-box';
import { Message } from '#components/message';
import { MessageDivider } from '#components/message-divider';
import { Reactions } from '#components/reactions';
import { SystemMessage, SystemMessageLink } from '#components/system-message';
import { TypingIndicator } from '#components/typing-indicator';

const NEO = { name: 'neo', avatar: '/avatars/neo.webp' };
const SAM = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };
const ALEX = { name: 'alex', avatar: '/avatars/2.png' };

export default function ChatBasic() {
  return (
    <div className="w-[760px]">
      <Chat
        className="h-150"
        header={(
          <ChannelHeader name="general" topic="Talk about anything">
            <ChannelHeaderButton icon="thread" label="Threads" />
            <ChannelHeaderButton icon="pin" label="Pinned Messages" />
          </ChannelHeader>
        )}
        typingIndicator={<TypingIndicator userNames={['alex']} />}
        chatBox={<ChatBox />}
      >
        <MessageDivider>December 24, 2026</MessageDivider>
        <Message user={NEO} time="7:58 PM" content="Who has time for a round on Friday?" />
        <Message user={SAM} time="8:02 PM" content="Me! I can bring snacks too" />
        <Message time="8:02 PM" content="And **one more person** who has never played"><Reactions reactions={[{ emoji: '🎉', count: 3, selected: true }]} /></Message>
        <SystemMessage type="join" time="8:05 PM"><SystemMessageLink>alex</SystemMessageLink> joined the party.</SystemMessage>
        <MessageDivider unread>December 25, 2026</MessageDivider>
        <Message user={ALEX} time="9:14 AM" content="Hi everyone, sam told me about this" />
        <Message user={NEO} time="9:16 AM" context={{ type: 'reply', user: ALEX, text: 'Hi everyone, sam told me about this', mention: true }} content="Welcome! We start at eight" />
      </Chat>
    </div>
  );
}
