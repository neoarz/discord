import { Message, MessageForward } from '#components/message';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function MessageForwarded() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={neo} time="11:38 AM">
        <MessageForward content="Game night moved to **Friday at 7 PM**. Bring snacks." source={{ name: 'Game Night', iconUrl: '/images/servers/game-night.webp', time: '11:02 AM' }} />
      </Message>
      <Message content="see this" />
    </div>
  );
}
