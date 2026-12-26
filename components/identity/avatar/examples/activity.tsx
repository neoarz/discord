import { Avatar } from '#components/avatar';

export default function AvatarActivity() {
  return (
    <div className="w-[460px] flex items-center gap-5 bg-dc-background-base-low p-6">
      <Avatar src="/avatars/1.png" status="streaming" />
      <Avatar src="/avatars/2.png" status="online" mobile />
      <Avatar src="/avatars/3.png" status="online" vr />
      <Avatar src="/avatars/neo.webp" status="online" typing />
      <Avatar src="/avatars/4.png" speaking />
      <Avatar src="/avatars/4.png" speaking="soundboard" />
      <Avatar src="/avatars/5.png" size={80} status="online" vr />
    </div>
  );
}
