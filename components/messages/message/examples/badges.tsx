import { Message, MessageLinkedRoleBadge, MessageNewMemberBadge } from '#components/message';
import { ServerTag } from '#components/server-tag';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };
const alex = { name: 'alex', avatar: '/avatars/2.png', color: '#9fc6eb' };

export default function MessageBadges() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={neo} userTag={<MessageNewMemberBadge />} time="11:31 AM" content="hi everyone!" />
      <Message user={sam} userTag={<><ServerTag name="GAME" badge="leaf" onClick={() => {}} /><MessageLinkedRoleBadge name="Speedrunner" color="#3bc487" /></>} time="11:32 AM" content="welcome, neo" />
      <Message user={alex} roleDot time="11:33 AM" content="good to see you" />
    </div>
  );
}
