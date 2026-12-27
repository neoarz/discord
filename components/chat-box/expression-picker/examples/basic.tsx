import { useState } from 'react';
import { EMOJI_PICKER_SECTIONS, EmojiPicker } from '#components/emoji-picker';
import { ExpressionPicker, type ExpressionPickerTab } from '#components/expression-picker';
import { GifPicker } from '#components/gif-picker';
import { STICKER_PICKER_PACKS, StickerPicker } from '#components/sticker-picker';

const GIF_CATEGORIES = [
  { name: 'Favorites', image: '/images/gifs/frog.webp', type: 'favorites' },
  { name: 'Trending GIFs', image: '/images/gifs/kitten.webp', type: 'trending' },
] as const;

export default function ExpressionPickerBasic() {
  const [tab, setTab] = useState<ExpressionPickerTab>('sticker');
  return (
    <div className="w-[530px] py-4 px-4">
      <ExpressionPicker tab={tab} onSelect={setTab}>
        {tab === 'gif' && <GifPicker categories={GIF_CATEGORIES} />}
        {tab === 'sticker' && <StickerPicker sections={STICKER_PICKER_PACKS} />}
        {tab === 'emoji' && <EmojiPicker sections={EMOJI_PICKER_SECTIONS} />}
      </ExpressionPicker>
    </div>
  );
}
