import { Chat, ChatSkeleton } from '#components/chat';
import { ChatBox } from '#components/chat-box';

export default function ChatLoading() {
  return (
    <div className="flex w-[600px] flex-col gap-4">
      <Chat className="h-140" chatBox={<ChatBox />}><ChatSkeleton /></Chat>
      <Chat className="h-60"><ChatSkeleton compact groupCount={2} /></Chat>
    </div>
  );
}
