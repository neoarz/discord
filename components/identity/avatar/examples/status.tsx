import { Avatar } from '#components/avatar';

export default function AvatarStatus() {
  return (
    <div className="w-[300px] flex items-center gap-4 bg-dc-background-base-low p-6">
      <Avatar src="/avatars/1.png" status="online" />
      <Avatar src="/avatars/2.png" status="idle" />
      <Avatar src="/avatars/neo.webp" status="dnd" />
      <Avatar src="/avatars/4.png" status="offline" />
      <Avatar src="/avatars/5.png" size={80} />
    </div>
  );
}
