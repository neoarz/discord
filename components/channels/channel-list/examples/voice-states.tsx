import { ChannelList, ChannelListAudience, ChannelListCategory, ChannelListItem, ChannelListVoiceUser } from '#components/channel-list';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png' };
const alex = { name: 'alex', avatar: '/avatars/2.png' };
const kim = { name: 'kim', avatar: '/avatars/5.png' };

export default function ChannelListVoiceStates() {
  return (
    <ChannelList className="pb-4">
      <ChannelListCategory name="Voice Channels">
        <ChannelListItem name="Lounge" type="voice" connected editable duration="1:04:12" />
        <ChannelListVoiceUser user={neo} priority speaking game={{ name: 'Minecraft', iconUrl: '/images/games/minecraft.webp' }} />
        <ChannelListVoiceUser user={sam} playingSound />
        <ChannelListVoiceUser user={alex} guest localMuted soundboardMuted />
        <ChannelListVoiceUser user={kim} unstable platform="playstation" />
        <ChannelListItem name="Game Room" type="voice" duration="12:40" />
        <ChannelListVoiceUser user={sam} selected live watching />
        <ChannelListVoiceUser user={neo} connecting />
        <ChannelListVoiceUser user={alex} ringing hovered onStopRinging={() => {}} />
        <ChannelListItem name="Movie Night" type="stage" live subtext="Which film is next?" />
        <ChannelListVoiceUser user={kim} />
        <ChannelListAudience count={42} />
      </ChannelListCategory>
    </ChannelList>
  );
}
