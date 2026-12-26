import { CallTileStream as Stream } from '#components/call-tile';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png' };

export default function CallTileStream() {
  return (
    <div className="grid w-[680px] grid-cols-2 gap-2">
      <Stream user={neo} image="/images/media/city.webp" quality="1080p 60FPS" watching reduced />
      <Stream user={sam} image="/images/media/plaza.webp" />
      <Stream user={neo} state="ended" />
      <Stream user={sam} state="failed" />
      <Stream user={neo} state="hidden" />
      <Stream user={sam} image="/images/media/city.webp" state="console" xbox />
    </div>
  );
}
