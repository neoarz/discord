import { Avatar } from '#components/avatar';
import catEarsImage from '#assets/decorations/cat-ears.png';
import catEarsMoving from '#assets/decorations/cat-ears-moving.webp';
import foxHatImage from '#assets/decorations/fox-hat.png';
import foxHatMoving from '#assets/decorations/fox-hat-moving.webp';
import ghostsImage from '#assets/decorations/ghosts.png';
import ghostsMoving from '#assets/decorations/ghosts-moving.webp';
import headsetImage from '#assets/decorations/headset.png';
import headsetMoving from '#assets/decorations/headset-moving.webp';

export default function AvatarDecoration() {
  return (
    <div className="w-[360px] flex items-center gap-6 bg-dc-background-base-low p-6">
      <Avatar src="/avatars/1.png" size={32} decoration={catEarsImage} movingDecoration={catEarsMoving} status="online" />
      <Avatar src="/avatars/2.png" size={40} decoration={headsetImage} movingDecoration={headsetMoving} status="dnd" />
      <Avatar src="/avatars/neo.webp" size={80} decoration={foxHatImage} movingDecoration={foxHatMoving} status="idle" />
      <Avatar src="/avatars/5.png" size={80} decoration={ghostsImage} movingDecoration={ghostsMoving} />
    </div>
  );
}
