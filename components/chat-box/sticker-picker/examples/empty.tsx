import { ExpressionPicker } from '#components/expression-picker';
import { STICKER_PICKER_PACKS, StickerPicker, type StickerPickerSection } from '#components/sticker-picker';

const SECTIONS: readonly StickerPickerSection[] = [
  { name: 'Game Night', server: { name: 'Game Night', iconUrl: '/images/servers/game-night.webp' }, canAdd: true, stickers: [] },
  { name: 'Art Club', server: { name: 'Art Club', iconUrl: '/images/servers/art-club.webp' }, canAdd: true, needsBoosts: true, stickers: [] },
  ...STICKER_PICKER_PACKS,
];

export default function StickerPickerEmpty() {
  return (
    <div className="grid w-[530px] gap-4 px-4 py-4">
      <ExpressionPicker tab="sticker" className="h-[440px]">
        <StickerPicker sections={SECTIONS} />
      </ExpressionPicker>
      <ExpressionPicker tab="sticker">
        <StickerPicker sections={[]} />
      </ExpressionPicker>
    </div>
  );
}
