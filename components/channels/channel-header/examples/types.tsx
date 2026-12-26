import { ChannelHeader, ChannelHeaderButton } from '#components/channel-header';

export default function ChannelHeaderTypes() {
  return (
    <div className="w-[560px] space-y-4 bg-dc-background-base-lowest py-4">
      <ChannelHeader name="neo" avatar="/avatars/neo.webp" status="online">
        <ChannelHeaderButton icon="phone-call" label="Start Voice Call" />
        <ChannelHeaderButton icon="video" label="Start Video Call" />
        <ChannelHeaderButton icon="pin" label="Pinned Messages" />
        <ChannelHeaderButton icon="group-plus" label="Add to DM" />
        <ChannelHeaderButton icon="user-circle-status" label="Show User Profile" />
      </ChannelHeader>
      <ChannelHeader name="rules" icon="book-check" />
      <ChannelHeader name="staff" icon="text-lock" topic="A long topic that does not fit in the bar: plans for **Friday**, who brings snacks, and links to all the games we want to play this year">
        <ChannelHeaderButton icon="chat" label="Show chat" count={3} />
        <ChannelHeaderButton icon="bell-slash" label="Notification Settings" hovered />
      </ChannelHeader>
      <ChannelHeader name="Snacks for Friday" parentName="general">
        <ChannelHeaderButton icon="bell" label="Notification Settings" />
        <ChannelHeaderButton icon="more-horizontal" label="More" />
      </ChannelHeader>
      <ChannelHeader name="ideas" icon="forum" />
      <ChannelHeader name="Lounge" icon="voice-normal" />
    </div>
  );
}
