import { ChatBox } from '#components/chat-box';

const RULES = 'Rules for game night: bring your own snacks, and whoever loses picks the next map. ';

export default function ChatBoxCharacterLimit() {
  return (
    <div className="w-[560px] py-4">
      <ChatBox defaultValue={RULES} maxLength={90} />
      <ChatBox defaultValue={RULES} maxLength={70} />
      <ChatBox defaultValue={RULES} maxLength={70} showNitroOffer />
    </div>
  );
}
