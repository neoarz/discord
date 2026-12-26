import { Invite } from '#components/invite';
import { Message } from '#components/message';

export default function InviteBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:14 PM" content="https://discord.gg/gamenight">
        <Invite
          serverName="Game Night"
          iconUrl="/images/servers/game-night.webp"
          accentColor="#b23a48"
          onlineCount={1284}
          memberCount={9310}
          established="Mar 2021"
          description="Board games on Fridays, co-op on Sundays. New players are always welcome."
          badge="community"
          tag={{ name: 'GAME', badge: 'sword' }}
          traits={[{ emoji: '🎲', label: 'Board games' }, { emoji: '🕹️', label: 'Co-op' }, { label: 'Chill' }]}
        />
      </Message>
      <Message user={{ name: 'sam', avatar: '/avatars/1.png' }} time="8:16 PM">
        <Invite
          serverName="Game Night"
          iconUrl="/images/servers/game-night.webp"
          accentColor="#b23a48"
          onlineCount={1284}
          memberCount={9310}
          established="Mar 2021"
          description="Board games on Fridays, co-op on Sundays. New players are always welcome."
          games={[
            { name: 'Minecraft', iconUrl: '/images/games/minecraft.webp', popular: true },
            { name: 'Rocket League', iconUrl: '/images/games/rocket-league.webp' },
            { name: 'Fortnite', iconUrl: '/images/games/fortnite.webp' },
          ]}
          traits={[{ emoji: '🎲', label: 'Board games' }, { emoji: '🕹️', label: 'Co-op' }, { label: 'Chill' }]}
          boosts={{ level: 2, count: 9 }}
          roles={[{ name: 'Player', color: '#3bc487' }, { name: 'Friday crew', color: '#9fc6eb' }]}
          defaultExpanded
        />
      </Message>
    </div>
  );
}
