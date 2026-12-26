import { ServerList, ServerListFolder, ServerListItem, ServerListUnavailable } from '#components/server-list';

const game = { name: 'Game Night', src: '/images/servers/game-night.webp' };
const music = { name: 'Music', src: '/images/servers/music.webp' };
const chess = { name: 'Chess Club', src: '/images/servers/chess-club.webp' };
const art = { name: 'Art', src: '/images/servers/art-club.webp' };

export default function ServerListRequests() {
  return (
    <div className="flex">
      <ServerList>
        <ServerListItem {...game} unavailable />
        <ServerListItem {...music} mentionCount={3} quiet />
        <ServerListItem {...chess} invitesPaused note="Muted" />
        <ServerListUnavailable count={2} />
      </ServerList>
      <ServerList>
        <ServerListFolder name="Pending Applications" icon="hourglass" servers={[]} defaultOpen>
          <ServerListItem {...art} joinRequest="pending" />
          <ServerListItem {...chess} joinRequest="rejected" />
          <ServerListItem {...music} joinRequest="approved" />
          <ServerListItem {...game} joinRequest="incomplete" />
        </ServerListFolder>
      </ServerList>
    </div>
  );
}
