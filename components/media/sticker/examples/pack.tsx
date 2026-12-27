import { StickerPackPopout } from '#components/sticker';

const IMAGES = ['smile', 'love', 'curious'].map((name) => `/images/stickers/wumpus-beyond/${name}.webp`);

export default function StickerPack() {
  return (
    <div className="w-[368px] py-4 grid gap-4 px-6">
      <StickerPackPopout name="Wave" packName="Wumpus Beyond" images={IMAGES} />
      <StickerPackPopout name="Wave" packName="Wumpus Beyond" images={IMAGES} unavailable />
    </div>
  );
}
