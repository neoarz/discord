import { CodeBlock } from '#components/code-block';
import { Message } from '#components/message';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

const LOG = [
  '\u001b[32mready\u001b[0m  signed in as \u001b[1mbored\u001b[0m',
  '\u001b[33mwarn\u001b[0m   3 messages are still waiting',
  '\u001b[31merror\u001b[0m  could not reach \u001b[4;36mgame night\u001b[0m',
  '\u001b[37;44m info \u001b[0m trying again in 5 seconds',
].join('\n');

export default function CodeBlockTerminal() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={bored} time="11:31 AM">
        <CodeBlock language="ansi">{LOG}</CodeBlock>
      </Message>
    </div>
  );
}
