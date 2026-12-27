import { Autocomplete, AutocompleteCommand, AutocompleteCommandBrowser, AutocompleteTitle } from '#components/autocomplete';
import { ChatBox } from '#components/chat-box';

const BORED = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;
const DEALER = { name: 'Card Dealer', avatar: '/avatars/5.png', app: true } as const;
const REMIND = { name: 'remind', description: 'Reminds someone about something later', options: [{ name: 'user', required: true }, { name: 'message', required: true }, { name: 'when' }] } as const;
const GROUPS = [
  { frequent: true, commands: [{ ...REMIND, user: BORED }, { user: DEALER, name: 'deal', description: 'Gives everyone seven cards' }] },
  { user: BORED, commands: [REMIND, { name: 'roles', description: 'Shows who has which role' }] },
  { user: DEALER, commands: [{ name: 'deal', description: 'Gives everyone seven cards' }, { name: 'shuffle', description: 'Mixes the cards' }] },
  { commands: [{ name: 'shrug', description: 'Appends ¯\\_(ツ)_/¯ to your message.' }, { name: 'spoiler', description: 'Marks your message as spoiler.' }] },
];

export default function AutocompleteCommands() {
  return (
    <div className="w-[700px] py-4">
      <AutocompleteCommandBrowser groups={GROUPS} className="mx-2 mb-2" />
      <ChatBox defaultValue="/" />
      <Autocomplete label="Commands" className="mx-2 mb-2">
        <AutocompleteTitle query="/re">Commands</AutocompleteTitle>
        <AutocompleteCommand user={BORED} selected {...REMIND} />
        <AutocompleteCommand user={DEALER} name="reveal" description="Turns the top card over" />
      </Autocomplete>
      <ChatBox defaultValue="/re" />
    </div>
  );
}
