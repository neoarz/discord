import { AvatarPile } from '#components/avatar-pile';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png' };

export default function AvatarPilePlaces() {
  return (
    <div className="grid w-fit justify-items-start gap-4 p-4">
      <AvatarPile size={32} users={[neo, sam, 'empty', 'empty']} />
      <AvatarPile size={32} users={[neo, sam, 'unknown']} />
      <div className="rounded-[8px] bg-[url('/images/media/city.webp')] bg-cover p-4"><AvatarPile overlay size={32} users={[neo, sam, 'empty', 'empty']} count={6} max={5} /></div>
    </div>
  );
}
