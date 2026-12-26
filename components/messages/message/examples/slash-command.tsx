import { Message } from '#components/message';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };
const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function MessageSlashCommand() {
  return (
    <div className="w-[560px] pb-4">
      <Message
        user={bored}
        time="11:33 AM"
        context={{ type: 'command', user: sam, command: 'timer create', options: [{ name: 'every', value: '30 minutes' }, { name: 'channel', value: '#reminders' }] }}
        highlight="ephemeral"
        content="The timer runs every **30 minutes** in <#reminders>."
      />
      <Message user={bored} time="11:34 AM" context={{ type: 'command', user: sam, command: 'Show Reminders', target: neo }} content="neo has no reminders." />
      <Message user={bored} time="11:35 AM" context={{ type: 'command', user: sam, command: 'Remind Me', target: { type: 'reply', user: neo, text: 'game night is on Friday' } }} content="I will remind you tomorrow." />
      <Message user={bored} time="11:36 AM" context={{ type: 'command', user: sam }} content="The board is ready." />
      <Message user={bored} time="11:37 AM" context={{ type: 'command', user: neo, command: 'timer create' }} highlight="ephemeral" ephemeralReason="You cannot use this command in this channel" content="No timer was created." />
    </div>
  );
}
