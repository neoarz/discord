import { AttachmentText } from '#components/attachment';
import { Message } from '#components/message';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };

const CODE = `import { Client, Events } from 'discord.js';

const client = new Client({ intents: ['Guilds'] });

client.once(Events.ClientReady, () => {
  console.log('bored is online');
});

client.login(process.env.TOKEN);`;

const NOTES = `Game night, Friday
- neo brings the snacks
- alex picks the first game
- sam has the big table

Doors open at eight.
Bring a chair if you have one.`;

export default function AttachmentTextFile() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={sam} time="11:39 AM" content="the code and my notes">
        <AttachmentText name="bot.ts" fileSize="237 bytes" content={CODE} />
        <AttachmentText name="notes.txt" fileSize="162 bytes" content={NOTES} defaultExpanded />
      </Message>
    </div>
  );
}
