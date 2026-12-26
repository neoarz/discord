import { BoostProgress } from '#components/boost-progress';
import { ChannelListItem, ChannelListCategory, ChannelList, ChannelListLink, ChannelListSeparator } from '#components/channel-list';

export default function ChannelListBasic() {
  return (
    <div className="w-[240px] bg-dc-background-base-lowest">
      <ChannelList serverName="Game Night" editable className="pb-4">
        <BoostProgress boostCount={5} goal={14} className="mt-3 mb-3" />
        <div>
          <ChannelListLink icon="calendar" label="Events" count={2} />
          <ChannelListLink icon="channel-list-magnifying-glass" label="Channels & Roles" />
          <ChannelListSeparator />
        </div>
        <ChannelListCategory name="Information" editable>
          <ChannelListItem name="announcements" type="announcements" unread />
          <ChannelListItem name="rules" type="rules" />
        </ChannelListCategory>
        <ChannelListCategory name="Archive" defaultCollapsed>
          <ChannelListItem name="old-events" />
        </ChannelListCategory>
        <ChannelListCategory name="Chat" editable>
          <ChannelListItem name="general" selected editable />
          <ChannelListItem name="events" unread mentionCount={3} />
          <ChannelListItem name="ideas" type="forum" unread onlyMentions />
          <ChannelListItem name="off-topic" muted />
          <ChannelListItem name="Lounge" type="voice" />
        </ChannelListCategory>
      </ChannelList>
    </div>
  );
}
