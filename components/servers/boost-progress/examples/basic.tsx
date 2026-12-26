import { BoostProgress } from '#components/boost-progress';
import { ChannelList, ChannelListItem, ChannelListLink } from '#components/channel-list';

export default function BoostProgressBasic() {
  return (
    <div className="w-[496px] flex gap-4">
      <ChannelList serverName="Game Night" className="pb-4">
        <div className="pt-3 pb-3"><BoostProgress boostCount={5} goal={14} /></div>
        <ChannelListLink icon="calendar" label="Events" />
        <ChannelListItem name="general" selected />
      </ChannelList>
      <ChannelList serverName="Book Club" className="pb-4">
        <div className="pt-3 pb-3"><BoostProgress boostCount={14} goal={14} hovered /></div>
        <ChannelListLink icon="calendar" label="Events" />
        <ChannelListItem name="general" selected />
      </ChannelList>
    </div>
  );
}
