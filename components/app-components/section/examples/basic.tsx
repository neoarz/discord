import { Button } from '#components/button';
import { Message } from '#components/message';
import { Section } from '#components/section';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function SectionBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={bored} time="11:19 AM">
        <Section accessory={<Button variant="secondary" size="sm">Edit</Button>}>{'**Protections:** 7 of 9 enabled\n-# **Off:** Prunes, invites'}</Section>
      </Message>
    </div>
  );
}
