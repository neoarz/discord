import { ChatBox } from '#components/chat-box';
import { TypingIndicator, TypingIndicatorSlowmode } from '#components/typing-indicator';

export default function TypingIndicatorSlowChannel() {
  return (
    <div className="w-[560px] py-4">
      <TypingIndicator userNames={['neo']}><TypingIndicatorSlowmode interval="10 seconds" /></TypingIndicator>
      <ChatBox />
      <TypingIndicator><TypingIndicatorSlowmode interval="10 seconds" remaining="0:07" emphasized /></TypingIndicator>
      <ChatBox />
    </div>
  );
}
