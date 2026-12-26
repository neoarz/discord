import { MutualList, MutualListServerItem } from '#components/mutual-list';

export default function MutualListServers() {
  return (
    <div className="w-[340px] py-4 px-4">
      <MutualList>
        <MutualListServerItem server={{ name: 'Game Night', image: '/images/servers/game-night.webp', badge: 'verified', nickname: 'sammy' }} />
        <MutualListServerItem server={{ name: 'Art Club', image: '/images/servers/art-club.webp', nickname: 'sam draws', avatar: '/avatars/5.png' }} />
        <MutualListServerItem server={{ name: 'Book Club' }} />
      </MutualList>
    </div>
  );
}
