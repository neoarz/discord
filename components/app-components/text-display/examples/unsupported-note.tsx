import { Message } from '#components/message';
import { TextDisplayUnsupported } from '#components/text-display';

const BORED = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function TextDisplayUnsupportedNote() {
  return (
    <div className="w-[560px] py-4">
      <Message user={BORED} time="8:02 PM"><TextDisplayUnsupported /></Message>
    </div>
  );
}
