import { ChannelList, ChannelListSkeleton } from '#components/channel-list';

export default function ChannelListLoading() {
  return (
    <div className="flex w-[496px] gap-4">
      <ChannelList serverName="Game Night">
        <ChannelListSkeleton />
      </ChannelList>
      <ChannelList serverName="Game Night" banner="/images/media/living-room.webp">
        <ChannelListSkeleton banner />
      </ChannelList>
    </div>
  );
}
