import { ChannelTabBar, ChannelTabBarTab } from '#components/channel-tab-bar';

export default function ChannelTabBarBasic() {
  return (
    <div className="h-10 w-[540px] shrink-0">
      <ChannelTabBar>
        <ChannelTabBarTab name="general" serverName="Game Night" iconUrl="/images/servers/game-night.webp" type="text" selected />
        <ChannelTabBarTab name="alex" avatar="/avatars/2.png" mentionCount={2} unread />
        <ChannelTabBarTab name="Friends" icon="friends" />
      </ChannelTabBar>
    </div>
  );
}
