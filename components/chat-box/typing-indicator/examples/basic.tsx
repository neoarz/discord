import { ChatBox } from '#components/chat-box';
import { TypingIndicator } from '#components/typing-indicator';

export default function TypingIndicatorBasic() {
  return (
    <div className="w-[560px] py-4">
      <TypingIndicator userNames={['neo', 'sam']} />
      <ChatBox />
    </div>
  );
}
