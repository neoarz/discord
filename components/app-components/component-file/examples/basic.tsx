import { ComponentFile } from '#components/component-file';
import { Container } from '#components/container';
import { Message } from '#components/message';
import { TextDisplay } from '#components/text-display';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function ComponentFileBasic() {
  return (
    <div className="w-[580px] pb-4">
      <Message user={bored} time="11:19 AM">
        <Container>
          <TextDisplay>{'The rules and the scores of last week.'}</TextDisplay>
          <ComponentFile name="rules.pdf" fileSize="48.2 KB" />
          <ComponentFile name="scores.csv" fileSize="2.4 KB" spoiler />
        </Container>
      </Message>
    </div>
  );
}
