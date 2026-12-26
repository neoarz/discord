import { Embed } from '#components/embed';
import { Message } from '#components/message';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };
const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function EmbedLink() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={sam} time="11:36 AM" content="https://example.com/rules">
        <Embed
          provider={{ name: 'Example' }}
          title="House rules"
          url="https://example.com/rules"
          description="Bring snacks, be on time and let everyone pick a game."
          thumbnail="/images/media/book-cart.webp"
          onRemove={() => undefined}
        />
      </Message>
      <Message user={sam} time="11:36 AM" content="https://example.com/trailer">
        <Embed provider={{ name: 'Example' }} title="The city at night" url="https://example.com/trailer" image="/images/media/city.webp" video={{ url: 'https://example.com/trailer' }} />
      </Message>
      <Message user={bored} time="11:37 AM">
        <Embed color="#3ba55c" description="Reminder saved." footer={{ text: 'Set by sam', iconUrl: '/avatars/1.png' }} timestamp="Today at 11:37 AM" />
        <Embed description="Only a time here." timestamp="Today at 11:37 AM" />
      </Message>
    </div>
  );
}
