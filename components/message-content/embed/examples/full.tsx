import { Embed } from '#components/embed';
import { Message } from '#components/message';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function EmbedFull() {
  return (
    <div className="w-[560px] shrink-0 pb-4">
      <Message user={bored} time="11:36 AM">
        <Embed
          color="#f0b132"
          author={{ name: 'neo', iconUrl: '/avatars/neo.webp' }}
          title="Game night"
          url="https://example.com"
          description="Could we move game night to **Friday**?"
          fields={[
            { name: 'Status', value: 'Approved', inline: true },
            { name: 'Channel', value: '<#ideas>', inline: true },
            { name: 'Votes', value: '16 for, 2 against' },
          ]}
          thumbnail="/images/servers/game-night.webp"
          footer={{ text: 'Suggestion 12' }}
        />
      </Message>
    </div>
  );
}
