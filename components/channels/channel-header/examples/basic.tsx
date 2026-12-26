import { ChannelHeader, ChannelHeaderButton } from '#components/channel-header';

export default function ChannelHeaderBasic() {
  return (
    <div className="w-[560px]">
      <ChannelHeader name="general" topic="Talk about anything">
        <ChannelHeaderButton icon="thread" label="Threads" />
        <ChannelHeaderButton icon="bell" label="Notification Settings" />
        <ChannelHeaderButton icon="pin" label="Pinned Messages" unread />
        <ChannelHeaderButton icon="group" label="Hide Member List" selected />
      </ChannelHeader>
    </div>
  );
}
