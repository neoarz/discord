import { ServerList, ServerListFolder, ServerListItem } from '#components/server-list';

const study = { name: 'Study' };
const chess = { name: 'Chess Club', src: '/images/servers/chess-club.webp' };
const art = { name: 'Art', src: '/images/servers/art-club.webp' };
const film = { name: 'Film', src: '/images/servers/movie-club.webp' };

export default function ServerListFolders() {
  return (
    <div className="w-[72px]">
      <ServerList>
        <ServerListFolder servers={[study, chess, art, film]} unread />
        <ServerListFolder name="School" color="#e67e22" servers={[chess, art]} media="screen" />
        <ServerListFolder name="Work" color="#3bc487" servers={[art, chess]} defaultOpen>
          <ServerListItem {...art} selected />
          <ServerListItem {...chess} media="voice" connected mentionCount={3} />
          <ServerListItem {...study} hovered />
        </ServerListFolder>
      </ServerList>
    </div>
  );
}
