import { CallTile, CallTileStream } from '#components/call-tile';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png' };
const alex = { name: 'alex', avatar: '/avatars/2.png' };

export default function CallTileSmall() {
  return (
    <div className="grid w-[640px] grid-cols-3 gap-2">
      <CallTile size="sm" user={neo} speaking />
      <CallTile size="sm" user={sam} muted hovered />
      <CallTileStream size="sm" user={alex} image="/images/media/plaza.webp" />
    </div>
  );
}
