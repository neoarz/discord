import { Container } from '#components/container';
import { Message } from '#components/message';
import { Separator } from '#components/separator';
import { TextDisplay } from '#components/text-display';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function SeparatorBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={bored} time="11:19 AM">
        <Container>
          <TextDisplay>With a line</TextDisplay>
          <Separator />
          <TextDisplay>With a line and more space</TextDisplay>
          <Separator spacing="lg" />
          <TextDisplay>With only the space</TextDisplay>
          <Separator spacing="lg" divider={false} />
          <TextDisplay>The end</TextDisplay>
        </Container>
      </Message>
    </div>
  );
}
