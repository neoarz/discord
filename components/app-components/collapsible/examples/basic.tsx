import { Button } from '#components/button';
import { Collapsible, CollapsibleItem } from '#components/collapsible';
import { Container } from '#components/container';
import { Message } from '#components/message';
import { Section } from '#components/section';
import { TextDisplay } from '#components/text-display';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function CollapsibleBasic() {
  return (
    <div className="w-[580px] pb-4">
      <Message user={bored} time="11:19 AM">
        <Collapsible>
          <CollapsibleItem label="How do I join?" defaultOpen>
            <TextDisplay>{'Press **Join** under the event. You get a message an hour before it starts.'}</TextDisplay>
          </CollapsibleItem>
          <CollapsibleItem label="Which games do we play?" description="Changes every week">
            <TextDisplay>{'The one with the most votes.'}</TextDisplay>
          </CollapsibleItem>
        </Collapsible>
      </Message>
      <Message user={bored} time="11:20 AM">
        <Container className="w-full">
          <TextDisplay>{'### Game Night'}</TextDisplay>
          <Collapsible>
            <CollapsibleItem label="Reminders" description="2 of 3 on" defaultOpen>
              <Section accessory={<Button variant="secondary" size="sm">Edit</Button>}>{'One hour before'}</Section>
            </CollapsibleItem>
            <CollapsibleItem label="Roles">
              <TextDisplay>{'<@&Host> and <@&Player>'}</TextDisplay>
            </CollapsibleItem>
          </Collapsible>
        </Container>
      </Message>
    </div>
  );
}
