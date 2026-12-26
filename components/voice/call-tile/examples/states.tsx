import { CallTile } from '#components/call-tile';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png' };
const alex = { name: 'alex', avatar: '/avatars/2.png' };
const kim = { name: 'kim', avatar: '/avatars/5.png' };

export default function CallTileStates() {
  return (
    <div className="grid w-[680px] grid-cols-2 gap-2">
      <CallTile user={neo} connection="bad" platform="mobile" />
      <CallTile user={sam} unstable />
      <CallTile user={kim} game={{ name: 'Minecraft', iconUrl: '/images/games/minecraft.webp' }} playingSound />
      <CallTile user={alex} blocked />
      <CallTile user={sam} cameraError={2015} />
      <CallTile user={neo} connection="lost" soundboardMuted />
    </div>
  );
}
