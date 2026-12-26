import { ServerListButton, ServerListFolder, ServerListItem, ServerList, ServerListSeparator } from '#components/server-list';

export default function ServerListBasic() {
  return (
    <div className="w-[72px]">
      <ServerList>
        <ServerListButton icon="clyde" label="Direct Messages" />
        <ServerListItem name="neo" round src="/avatars/neo.png" mentionCount={2} unread />
        <ServerListSeparator />
        <ServerListItem name="Game Night" src="/images/servers/game-night.png" selected />
        <ServerListItem name="Book Club" unread media="voice" activities={{ voice: [{ name: 'neo', avatar: '/avatars/neo.png' }] }} />
        <ServerListFolder name="School" servers={[{ name: 'Study' }, { name: 'Chess Club', src: '/images/servers/chess-club.png' }, { name: 'Art', src: '/images/servers/art-club.png' }]} mentionCount={12} />
        <ServerListItem name="Music" src="/images/servers/music.png" mentionCount={1204} unread />
        <ServerListButton icon="circle-plus" label="Add a Server" />
        <ServerListButton icon="compass" label="Discover" />
      </ServerList>
    </div>
  );
}
