import { CodeBlock } from '#components/code-block';
import { Message } from '#components/message';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

const CODE = `import { Client } from 'discord.js';

const client = new Client({ intents: [] });

client.once('ready', () => {
  console.log('Ready'); // 1 server
});`;

export default function CodeBlockTypescript() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={bored} time="11:31 AM">
        <CodeBlock language="ts" hovered className="w-full">{CODE}</CodeBlock>
      </Message>
    </div>
  );
}
