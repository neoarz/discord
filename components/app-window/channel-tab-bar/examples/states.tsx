import { ChannelTabBar, ChannelTabBarTab } from '#components/channel-tab-bar';

export default function ChannelTabBarStates() {
  return (
    <div className="grid w-[540px] shrink-0 auto-rows-[40px] gap-4">
      <ChannelTabBar>
        <ChannelTabBarTab name="rules" serverName="Game Night" iconUrl="/images/servers/game-night.webp" type="rules" pinned />
        <ChannelTabBarTab name="book-of-the-month" serverName="Book Club" type="text" unread />
        <ChannelTabBarTab name="sam" avatar="/avatars/1.png" typing />
      </ChannelTabBar>
      <ChannelTabBar>
        <ChannelTabBarTab name="Lounge" serverName="Book Club" type="voice" connected />
        <ChannelTabBarTab name="Movie Night" serverName="Book Club" type="voice" connected live />
        <ChannelTabBarTab name="Friends" icon="friends" hovered />
      </ChannelTabBar>
    </div>
  );
}
