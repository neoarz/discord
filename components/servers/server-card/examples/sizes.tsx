import { ServerCard, ServerCardJoinHub } from '#components/server-card';

const server = {
  name: 'Game Night',
  description: 'Board games, party games and long strategy games.',
  iconUrl: '/images/servers/game-night.webp',
  image: '/images/media/lounge.webp',
  memberCount: 936,
};

export default function ServerCardSizes() {
  return (
    <div className="w-[720px] shrink-0 py-4 flex flex-wrap items-start gap-4 px-4">
      <ServerCard {...server} size="sm" onlineCount={128} />
      <ServerCard {...server} size="sm" onlineCount={128} disabled />
      <ServerCard {...server} className="max-w-60" size="md" />
      <ServerCardJoinHub className="min-w-75 flex-1" />
      <ServerCardJoinHub className="min-w-75 flex-1" joined />
    </div>
  );
}
