import { CallTileActivity as Activity } from '#components/call-tile';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png' };
const alex = { name: 'alex', avatar: '/avatars/2.png' };

export default function CallTileActivity() {
  return (
    <div className="grid w-[680px] grid-cols-[1fr_250px] items-start gap-2">
      <Activity name="Bored" image="/images/media/stars.webp" users={[neo, sam, alex]} onJoin={() => {}} />
      <Activity name="Bored" image="/images/media/stars.webp" users={[neo]} onJoin={() => {}} />
    </div>
  );
}
