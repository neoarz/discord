import { ServerCard, ServerCardSkeleton } from '#components/server-card';

const gameNight = {
  name: 'Game Night',
  description: 'Board games, party games and long strategy games. We play every Friday, and new players are always welcome.',
  iconUrl: '/images/servers/game-night.webp',
  image: '/images/media/lounge.webp',
  onlineCount: 1284,
  memberCount: 9360,
};

export default function ServerCardBasic() {
  return (
    <div className="w-[640px] shrink-0 py-4 grid grid-cols-2 gap-4 px-4">
      <ServerCard {...gameNight} badge="verified" />
      <ServerCard {...gameNight} hovered />
      <ServerCard {...gameNight} loading />
      <ServerCard name="Art Club" description="Share your sprites." iconUrl="/images/servers/art-club.webp" image="/images/media/lagoon.webp" onlineCount={312} memberCount={4021} />
      <ServerCard name="Quiet Corner" iconUrl="/images/servers/movie-club.webp" onlineCount={8} memberCount={1} />
      <ServerCardSkeleton />
    </div>
  );
}
