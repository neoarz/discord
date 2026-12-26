import { Message } from '#components/message';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function MessageEphemeral() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={bored} time="11:33 AM" highlight="ephemeral" content="You have no reminders." />
    </div>
  );
}
