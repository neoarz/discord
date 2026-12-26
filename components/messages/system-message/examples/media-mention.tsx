import { Message } from '#components/message';

const NEO = { name: 'neo', avatar: '/avatars/neo.webp' };
const SAM = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };

export default function SystemMessageMediaMention() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={NEO} time="8:12 PM" context={{ type: 'reply', user: SAM, media: { title: 'The last jump', time: '0:15', type: 'clip' } }} mediaTime="0:15" content="how did you do that?" />
      <Message user={NEO} time="8:14 PM" context={{ type: 'reply', user: SAM, media: { title: 'river.mp4', time: '1:02' } }} mediaTime="1:02" content="🎉" />
    </div>
  );
}
