import { Message } from '#components/message';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function GuideReply() {
  return (
    <div className="w-[520px] pb-4">
      <Message
        user={bored}
        time="11:32 AM"
        content="Tonight at 8! **Don't be late.**"
        context={{ type: 'reply', user: neo, text: 'when is game night?' }}
      />
    </div>
  );
}
