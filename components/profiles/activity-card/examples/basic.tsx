import { ActivityCard, ActivityCardGame, ActivityCardVoice } from '#components/activity-card';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png' };
const alex = { name: 'alex', avatar: '/avatars/2.png' };

export default function ActivityCardBasic() {
  return (
    <div className="w-[360px] py-4 grid gap-3 px-4">
      <ActivityCard user={neo} subtext="Minecraft – 2h" image="/images/games/minecraft.webp" />
      <ActivityCard user={neo} title="neo and kim" subtext="Playing Multiple Games" multiple>
        <ActivityCardVoice serverName="Movie Club" serverIcon="/images/servers/movie-club.webp" channelName="Cinema" users={[neo]} />
      </ActivityCard>
      <ActivityCard user={sam} status="idle" title="sam, neo, and 2 others" subtext="Minecraft – 4h" image="/images/games/minecraft.webp">
        <ActivityCardVoice serverName="Game Night" serverIcon="/images/servers/game-night.webp" channelName="Lounge" users={[sam, neo, alex, { ...alex, name: 'kim' }]} />
        <ActivityCardGame title="Building a castle" subtext="In a party (2 of 4)" image="/images/games/minecraft-cover.webp" smallImage="/images/games/minecraft.webp" actionLabel="Join" />
      </ActivityCard>
    </div>
  );
}
