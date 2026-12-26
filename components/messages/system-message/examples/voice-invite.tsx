import { Message } from '#components/message';
import { SystemMessageVoiceInviteCard } from '#components/system-message';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };
const alex = { name: 'alex', avatar: '/avatars/2.png' };

export default function SystemMessageVoiceInvite() {
  return (
    <div className="w-[560px] shrink-0 pb-4">
      <Message user={neo} time="11:20 AM">
        <SystemMessageVoiceInviteCard serverName="Game Night" channelName="Lounge" users={[neo, sam, alex]} />
      </Message>
      <Message user={neo} time="11:21 AM">
        <SystemMessageVoiceInviteCard serverName="Game Night" channelName="Lounge" />
      </Message>
      <Message user={sam} time="11:22 AM">
        <SystemMessageVoiceInviteCard serverName="Game Night" channelName="Lounge" users={[neo]} own authorAbsent joined />
      </Message>
    </div>
  );
}
