import { ActivityCard, ActivityCardGame, ActivityCardStream, ActivityCardVoice } from '#components/activity-card';

const sam = { name: 'sam', avatar: '/avatars/1.png' };
const alex = { name: 'alex', avatar: '/avatars/2.png' };

export default function ActivityCardLive() {
  return (
    <div className="w-[360px] py-4 px-4">
      <ActivityCard user={alex} status="dnd" title="alex and sam" subtext="Minecraft – 2h" image="/images/games/minecraft.png">
        <ActivityCardVoice serverName="Book Club" serverIcon="/images/servers/book-club.png" channelName="Reading room" users={[alex, sam]} />
        <ActivityCardStream user={alex} subtext="Minecraft" image="/images/media/city.png" />
        <ActivityCardGame title="Minecraft" subtext="2 People" users={[alex, sam]} />
      </ActivityCard>
    </div>
  );
}
