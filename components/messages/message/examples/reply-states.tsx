import { Message, type MessageContext } from '#components/message';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };
const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

const REPLIES: readonly (readonly [string, MessageContext])[] = [
  ['yes, see you there', { type: 'reply', user: sam, text: '**Friday** at `7 PM`, right? <:wave|👋:>', mention: true }],
  ['nice picture', { type: 'reply', user: sam, attachment: true }],
  ['i can hear the rain', { type: 'reply', user: sam, attachment: 'voice-message' }],
  ['same', { type: 'reply', user: sam, attachment: 'sticker' }],
  ['thank you', { type: 'reply', user: bored, attachment: 'command' }],
  ['that button does not work', { type: 'reply', user: bored, attachment: 'message' }],
  ['no comment', { type: 'reply', user: sam, state: 'blocked' }],
  ['what did it say?', { type: 'reply', state: 'deleted' }],
  ['still loading here', { type: 'reply', state: 'unavailable' }],
  ['welcome!', { type: 'reply', system: 'join', text: 'alex just showed up!' }],
  ['this one again', { type: 'reply', user: sam, forwarded: true, text: 'Bring snacks' }],
];

export default function MessageReplyStates() {
  return (
    <div className="w-[560px] pb-4">
      {REPLIES.map(([content, context]) => <Message key={content} user={neo} time="11:31 AM" context={context} content={content} />)}
    </div>
  );
}
