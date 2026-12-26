import { ActivityLine } from '#components/activity-line';
import { MutualList, MutualListFriend, MutualListSummary } from '#components/mutual-list';

const alex = { name: 'alex', avatar: '/avatars/2.png' };
const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png' };

export default function MutualListBasic() {
  return (
    <div className="w-[340px] py-4 grid gap-3 px-4">
      <MutualListSummary friends={[alex, neo]} serverCount={3} />
      <MutualListSummary servers={[{ name: 'Game Night', image: '/images/servers/game-night.webp' }, { name: 'Art Club', image: '/images/servers/art-club.webp' }, { name: 'Movie Club', image: '/images/servers/movie-club.webp' }]} />
      <MutualList>
        <MutualListFriend user={alex} serverTag={{ name: 'GAME', badge: 'leaf' }} hovered />
        <MutualListFriend user={neo} status="idle" subtext={<ActivityLine emoji="🍜" text="Lunch, back at two" />} />
        <MutualListFriend user={sam} status="offline" />
      </MutualList>
    </div>
  );
}
