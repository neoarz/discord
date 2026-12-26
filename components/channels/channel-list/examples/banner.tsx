import { ChannelList, ChannelListCategory, ChannelListItem, ChannelListThread, ChannelListThreads } from '#components/channel-list';

export default function ChannelListBanner() {
  return (
    <div className="w-[240px] bg-dc-background-base-lowest">
      <ChannelList serverName="Game Night" banner="/images/media/living-room.webp" editable className="pb-4">
        <ChannelListCategory name="Chat">
          <ChannelListItem name="general" unread />
          <ChannelListThreads>
            <ChannelListThread name="Snacks for Friday" selected />
            <ChannelListThread name="Who brings the board games?" unread mentionCount={12} />
          </ChannelListThreads>
          <ChannelListItem name="ideas" type="forum" unread newCount={3} />
          <ChannelListItem name="staff" private />
          <ChannelListItem name="horror-games" ageRestricted />
          <ChannelListItem name="movie-endings" spoiler />
          <ChannelListItem name="photos" type="media" mentionCount={1204} />
        </ChannelListCategory>
      </ChannelList>
    </div>
  );
}
