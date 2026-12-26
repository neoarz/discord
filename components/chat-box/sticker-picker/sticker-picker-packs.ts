import type { StickerPickerSection } from '#components/sticker-picker';
import { STICKER_IMAGES } from './sticker-picker-images';
import { STICKER_PACKS, stickerFile } from './sticker-picker-names';

const imageOf = (pack: string, sticker: string) => STICKER_IMAGES[stickerFile(pack, sticker)] ?? '';

export const STICKER_PICKER_PACKS: readonly StickerPickerSection[] = Object.entries(STICKER_PACKS).map(([name, { cover, stickers }]) => ({
  name,
  image: imageOf(name, cover),
  stickers: stickers.map((sticker) => ({ name: sticker, src: imageOf(name, sticker) })),
}));
