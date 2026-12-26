import { ServerPile } from '#components/server-pile';

const servers = [
  { name: 'Game Night', image: '/images/servers/game-night.webp' },
  { name: 'Book Club', image: '/images/servers/book-club.webp' },
  { name: 'Movie Club', image: '/images/servers/movie-club.webp' },
  { name: 'Chess Club', image: '/images/servers/chess-club.webp' },
  { name: 'Art Club', image: '/images/servers/art-club.webp' },
];

export default function ServerPileBasic() {
  return (
    <div className="grid w-fit justify-items-start gap-4 p-4">
      <ServerPile servers={servers} countLabel="Movie Club, Chess Club and Art Club" />
      <ServerPile servers={servers} max={5} />
      <ServerPile servers={servers} size={20} />
      <ServerPile servers={servers} size={16} showCount={false} />
    </div>
  );
}
