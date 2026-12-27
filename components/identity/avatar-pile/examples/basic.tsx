import { AvatarPile } from '#components/avatar-pile';

const users = [
  { name: 'neo', avatar: '/avatars/neo.webp' },
  { name: 'sam', avatar: '/avatars/1.png' },
  { name: 'alex', avatar: '/avatars/2.png' },
];

export default function AvatarPileBasic() {
  return (
    <div className="w-[260px] py-4 grid justify-items-start gap-4 px-4">
      <AvatarPile users={users} showNames />
      <AvatarPile users={users} count={15} max={4} />
      <AvatarPile users={users} count={5} size={32} showVoiceIcon />
      <AvatarPile users={users} count={5} max={4} size={16} />
      <AvatarPile users={users} size={56} />
    </div>
  );
}
