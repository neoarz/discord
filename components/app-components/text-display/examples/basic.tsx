import { Message } from '#components/message';
import { TextDisplay } from '#components/text-display';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function TextDisplayBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={bored} time="11:19 AM">
        <TextDisplay>{'### Weekly event\nVote in <#polls> before **Friday**.\n-# Ends in 2 days'}</TextDisplay>
      </Message>
    </div>
  );
}
