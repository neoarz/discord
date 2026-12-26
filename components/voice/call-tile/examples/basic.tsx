import { CallTile } from '#components/call-tile';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png' };
const alex = { name: 'alex', avatar: '/avatars/2.png' };
const kim = { name: 'kim', avatar: '/avatars/5.png' };

export default function CallTileBasic() {
  return (
    <div className="grid w-[680px] grid-cols-2 gap-2 p-[3px]">
      <CallTile user={neo} speaking verified />
      <CallTile user={sam} muted />
      <CallTile user={alex} deafened hovered />
      <CallTile user={kim} serverMuted guest />
      <CallTile user={neo} image="/images/media/living-room.webp" speaking />
      <CallTile user={alex} ringing />
    </div>
  );
}
