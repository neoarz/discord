import { ActionRow } from '#components/action-row';
import { Button } from '#components/button';
import { Container } from '#components/container';
import { Message } from '#components/message';
import { Section } from '#components/section';
import { Separator } from '#components/separator';
import { TextDisplay } from '#components/text-display';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };
const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function ContainerSettings() {
  return (
    <div className="w-[580px] pb-4">
      <Message user={bored} time="11:19 AM" context={{ type: 'command', user: sam, command: 'settings' }} highlight="ephemeral">
        <Container>
          <TextDisplay>{'### Settings'}</TextDisplay>
          <Section accessory={<Button variant="secondary" size="sm">Edit</Button>}>{'**Protections:** 7 of 9 enabled\n-# **Off:** Prunes, invites'}</Section>
          <Section accessory={<Button variant="secondary" size="sm">Edit</Button>}>{'**Kicks:** Remove staff roles\n-# On the first kick'}</Section>
          <Separator />
          <TextDisplay>{'**Alerts:** <#mod-logs>\n**Allowed:** 1 bot'}</TextDisplay>
          <ActionRow>
            <Button variant="primary" size="sm" disabled>Overview</Button>
            <Button variant="secondary" size="sm">Limits</Button>
            <Button variant="secondary" size="sm">Permissions</Button>
          </ActionRow>
        </Container>
      </Message>
    </div>
  );
}
