import { InviteChannel, InviteStream } from '#components/invite';
import { Message } from '#components/message';

const server = { serverName: 'Game Night', serverIcon: '/images/servers/game-night.webp' };

export default function InviteChannels() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:14 PM">
        <InviteChannel channelName="Lounge" badge="verified" {...server} />
        <InviteChannel channelName="Lounge" voice={{ participants: [{ name: 'neo', avatar: '/avatars/neo.webp' }, { name: 'sam', avatar: '/avatars/1.png' }], authorInVoice: true }} {...server} />
        <InviteChannel invite type="stage" channelName="Friday quiz" {...server} />
      </Message>
      <Message user={{ name: 'sam', avatar: '/avatars/1.png' }} time="8:16 PM">
        <InviteStream userName="sam" {...server} />
        <InviteStream userName="sam" state="watching" channelName="Lounge" {...server} />
        <InviteStream userName="sam" state="ended" {...server} />
      </Message>
    </div>
  );
}
