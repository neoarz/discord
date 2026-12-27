import { ChannelList, ChannelListCategory, ChannelListItem, ChannelListVoiceUser } from '#components/channel-list';
import { ServerTag } from '#components/server-tag';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png' };
const alex = { name: 'alex', avatar: '/avatars/2.png' };
const kim = { name: 'kim', avatar: '/avatars/5.png' };

export default function ChannelListVoice() {
  return (
    <ChannelList className="pb-4">
      <ChannelListCategory name="Voice Channels" voiceUsers={[kim]} editable>
        <ChannelListItem name="Lounge" type="voice" connected subtext="Building a castle" duration="5:23" />
        <ChannelListVoiceUser user={neo} speaking><ServerTag name="GAME" badge="leaf" /></ChannelListVoiceUser>
        <ChannelListVoiceUser user={sam} muted deafened />
        <ChannelListVoiceUser user={alex} video live />
        <ChannelListItem name="Duo" type="voice" userCount={1} userLimit={2} />
        <ChannelListVoiceUser user={kim} serverMuted />
        <ChannelListItem name="Town Hall" type="voice" userCount={104} userLimit={250} videoLimit />
        <ChannelListItem name="Meeting" type="voice" private hovered editable />
        <ChannelListItem name="Staff Room" type="voice" locked />
      </ChannelListCategory>
    </ChannelList>
  );
}
