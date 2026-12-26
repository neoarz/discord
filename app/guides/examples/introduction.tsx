import { ActionRow } from '#components/action-row';
import { Button } from '#components/button';
import { Embed } from '#components/embed';
import { Message } from '#components/message';
import { Reactions } from '#components/reactions';

const neo = { name: 'neo', avatar: '/avatars/neo.png' };
const bored = { name: 'bored', avatar: '/avatars/bored.png', app: true };

export default function GuideIntroduction() {
  return (
    <div className="w-[520px] pb-4">
      <Message user={neo} time="11:31 AM" content="when is game night?" />
      <Message
        user={bored}
        time="11:32 AM"
        content="Tonight at 8! **Don't be late.**"
        context={{ type: 'reply', user: neo, text: 'when is game night?' }}
      >
        <Embed
          color="#5865f2"
          title="Game Night"
          description="Bring a friend and something to eat."
          fields={[
            { name: 'Where', value: '<#Lounge:voice>', inline: true },
            { name: 'Going', value: '12 people', inline: true },
          ]}
        />
        <ActionRow>
          <Button variant="success" size="sm">Join</Button>
          <Button variant="secondary" size="sm">Maybe</Button>
        </ActionRow>
        <Reactions reactions={[{ emoji: '🎉', count: 4, selected: true }, { emoji: '🍕', count: 2 }]} />
      </Message>
    </div>
  );
}
