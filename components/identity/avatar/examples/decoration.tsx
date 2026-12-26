import { Avatar } from '#components/avatar';
import catEarsImage from '#assets/decorations/cat-ears.png';
import foxHatImage from '#assets/decorations/fox-hat.png';
import ghostsImage from '#assets/decorations/ghosts.png';
import headsetImage from '#assets/decorations/headset.png';

export default function AvatarDecoration() {
  return (
    <div className="w-[360px] flex items-center gap-6 bg-dc-background-base-low p-6">
      <Avatar src="/avatars/1.png" size={32} decoration={catEarsImage} status="online" />
      <Avatar src="/avatars/2.png" size={40} decoration={headsetImage} status="dnd" />
      <Avatar src="/avatars/neo.webp" size={80} decoration={foxHatImage} status="idle" />
      <Avatar src="/avatars/5.png" size={80} decoration={ghostsImage} />
    </div>
  );
}
