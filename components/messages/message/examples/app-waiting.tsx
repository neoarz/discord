import { Message } from '#components/message';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: true };

export default function MessageAppWaiting() {
  return (
    <div className="w-[480px] pb-4">
      <Message user={bored} time="11:31 AM" interaction="thinking" />
      <Message user={bored} time="11:32 AM" interaction="timed-out" />
      <Message user={bored} time="11:33 AM" interaction="failed" />
    </div>
  );
}
