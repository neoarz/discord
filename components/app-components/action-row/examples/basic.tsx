import { ActionRow } from '#components/action-row';
import { Button } from '#components/button';
import { Message } from '#components/message';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function ActionRowBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={bored} time="11:19 AM">
        <ActionRow>
          <Button variant="primary" size="sm">Join</Button>
          <Button variant="secondary" size="sm">Maybe</Button>
          <Button variant="danger" size="sm">Leave</Button>
        </ActionRow>
        <ActionRow>
          <Button variant="primary" size="sm" loading>Join</Button>
          <Button variant="secondary" size="sm" loading>Maybe</Button>
          <Button variant="primary" size="sm" icon="shop">Get Player Pass</Button>
        </ActionRow>
      </Message>
    </div>
  );
}
