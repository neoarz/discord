import { ChatBox } from '#components/chat-box';

export default function ChatBoxBasic() {
  return (
    <div className="w-[560px] py-4">
      <ChatBox placeholder="Message #general" />
      <ChatBox defaultValue="on my way" showSendButton />
      <ChatBox placeholder="Message @neo" compact openPicker="reaction" />
      <ChatBox placeholder="You do not have permission to send messages in this channel." disabled />
    </div>
  );
}
