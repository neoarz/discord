import { ChatBox, ChatBoxWelcomeBar } from '#components/chat-box';

export default function ChatBoxWelcome() {
  return (
    <div className="w-[560px] py-4">
      <ChatBox floatingBars={<ChatBoxWelcomeBar title="Say hi to everyone" />} />
      <ChatBox floatingBars={<ChatBoxWelcomeBar title="Say hi to everyone" state="done" />} />
      <ChatBox floatingBars={<ChatBoxWelcomeBar title="Pick a map for game night" state="next" channel="game-night" />} />
    </div>
  );
}
