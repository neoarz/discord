import { ActionRow } from '#components/action-row';
import { Button } from '#components/button';
import { Message } from '#components/message';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function ButtonVariants() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={bored} time="11:21 AM" content="Every button style">
        <ActionRow>
          <Button variant="primary" size="sm">Primary</Button>
          <Button variant="secondary" size="sm">Secondary</Button>
          <Button variant="success" size="sm">Success</Button>
          <Button variant="danger" size="sm">Danger</Button>
          <Button variant="link" size="sm">Link</Button>
        </ActionRow>
        <ActionRow>
          <Button variant="secondary" size="sm" emoji="🎉">Join</Button>
          <Button variant="secondary" size="sm" emoji="👍" />
          <Button variant="primary" size="sm" disabled>Disabled</Button>
        </ActionRow>
      </Message>
    </div>
  );
}
