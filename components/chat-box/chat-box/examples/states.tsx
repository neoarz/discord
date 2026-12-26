import { ChatBox, ChatBoxPlaceholder, ChatBoxStickers } from '#components/chat-box';
import waveImage from '#assets/stickers/wumpus-beyond/wave.png';

const STICKERS = [{ name: 'Wave', src: waveImage }];

export default function ChatBoxStates() {
  return (
    <div className="w-[560px] py-4">
      <ChatBox attachments={<ChatBoxStickers stickers={STICKERS} />} defaultValue="hello there" />
      <ChatBox className="mt-4" invalid />
      <ChatBox className="my-4" highlighted />
      <ChatBoxPlaceholder />
    </div>
  );
}
