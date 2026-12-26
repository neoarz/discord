import { StickerPackPopout } from '#components/sticker';
import curiousImage from '#assets/stickers/wumpus-beyond/curious.png';
import loveImage from '#assets/stickers/wumpus-beyond/love.png';
import smileImage from '#assets/stickers/wumpus-beyond/smile.png';

export default function StickerPack() {
  return (
    <div className="w-[368px] py-4 grid gap-4 px-6">
      <StickerPackPopout name="Wave" packName="Wumpus Beyond" images={[smileImage, loveImage, curiousImage]} />
      <StickerPackPopout name="Wave" packName="Wumpus Beyond" images={[smileImage, loveImage, curiousImage]} unavailable />
    </div>
  );
}
