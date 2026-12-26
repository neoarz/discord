import { Chat, ChatServerStart } from '#components/chat';

export default function ChatNewServer() {
  return (
    <div className="w-[600px]">
      <Chat><ChatServerStart serverName="Game Night" steps={['invite', 'personalize', 'message', 'app']} completed={['personalize']} /></Chat>
    </div>
  );
}
