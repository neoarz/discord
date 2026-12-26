import { AppOverflowMenu } from '#components/app-overflow-menu';
import { Container } from '#components/container';
import { ContextMenuGroup, ContextMenuItem } from '#components/context-menu';
import { Message } from '#components/message';
import { Section } from '#components/section';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function AppOverflowMenuBasic() {
  return (
    <div className="h-[380px] w-[560px]">
      <Message user={bored} time="8:00 PM">
        <Container className="w-[260px]">
          <Section
            accessory={
              <AppOverflowMenu open>
                <ContextMenuGroup label="Event">
                  <ContextMenuItem emoji="📌" subtext="Everyone gets a message">Remind all</ContextMenuItem>
                  <ContextMenuItem emoji="📅">Change the time</ContextMenuItem>
                  <ContextMenuItem icon="link-external-small">Open the calendar</ContextMenuItem>
                </ContextMenuGroup>
                <ContextMenuGroup label="Danger zone"><ContextMenuItem variant="danger">Cancel the event</ContextMenuItem></ContextMenuGroup>
              </AppOverflowMenu>
            }
          >
            {'**Game Night**\nFriday at 8:00 PM'}
          </Section>
        </Container>
      </Message>
    </div>
  );
}
