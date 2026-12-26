import { Message } from '#components/message';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };

export default function MessageMentioned() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={sam} time="11:34 AM" highlight="mention" content="<@neo> game night moved to <t:Friday at 7:00 PM>" edited />
    </div>
  );
}
