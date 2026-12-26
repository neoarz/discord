import { ExpressionPicker } from '#components/expression-picker';
import { STICKER_PICKER_PACKS, StickerPicker, type StickerPickerSection } from '#components/sticker-picker';
import supImage from '#assets/stickers/doggo-replies/sup.png';
import helloImage from '#assets/stickers/melty-chihuahua/hello.png';
import waveImage from '#assets/stickers/wumpus-beyond/wave.png';

const SECTIONS: readonly StickerPickerSection[] = [
  { name: 'Frequently Used', icon: 'clock', stickers: [{ name: 'Wave', src: waveImage }, { name: 'Sup', src: supImage }, { name: 'Hello', src: helloImage }] },
  { name: 'Game Night', server: { name: 'Game Night', iconUrl: '/images/servers/game-night.webp' }, canAdd: true, stickers: [{ name: 'Capybara', src: '/images/emoji/capybara.png' }, { name: 'Cool Duck', src: '/images/emoji/duck.png' }] },
  { name: 'Art Club', server: { name: 'Art Club', iconUrl: '/images/servers/art-club.webp' }, locked: true, stickers: [{ name: 'Snail', src: '/images/emoji/snail.png' }, { name: 'Donut', src: '/images/emoji/donut.png' }] },
  ...STICKER_PICKER_PACKS,
];

export default function StickerPickerBasic() {
  return (
    <div className="w-[530px] py-4 grid gap-4 px-4">
      <ExpressionPicker tab="sticker" className="h-[620px]">
        <StickerPicker sections={SECTIONS} defaultInspected="Capybara" />
      </ExpressionPicker>
      <ExpressionPicker tab="sticker" className="h-[340px]">
        <StickerPicker sections={SECTIONS} defaultQuery="zebra" />
      </ExpressionPicker>
    </div>
  );
}
