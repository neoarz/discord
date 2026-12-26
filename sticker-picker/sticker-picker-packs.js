import { STICKER_IMAGES } from './sticker-picker-images.js';
import { STICKER_PACKS, stickerFile } from './sticker-picker-names.js';
const imageOf = (pack, sticker) => STICKER_IMAGES[stickerFile(pack, sticker)] ?? '';
export const STICKER_PICKER_PACKS = Object.entries(STICKER_PACKS).map(([name, { cover, stickers }]) => ({
    name,
    image: imageOf(name, cover),
    stickers: stickers.map((sticker) => ({ name: sticker, src: imageOf(name, sticker) })),
}));
