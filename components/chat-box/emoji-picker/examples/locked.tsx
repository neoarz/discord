import { EMOJI_PICKER_SECTIONS, EmojiPicker, type EmojiPickerEmoji, type EmojiPickerSection } from '#components/emoji-picker';
import { ExpressionPicker } from '#components/expression-picker';

const PICTURES = ['cassette', 'banana', 'plant', 'crane', 'snail', 'duck', 'donut', 'disco', 'cat', 'capybara'];
const EMOJI: readonly EmojiPickerEmoji[] = Array.from({ length: 40 }, (_, index) => {
  const picture = PICTURES[index % PICTURES.length];
  return { value: `/images/emoji/${picture}.png`, name: `${picture}_${index}`, locked: true };
});
const SERVERS = ['Music', 'Art Club', 'Book Club', 'Chess Club', 'Game Night', 'Movie Club'];

const SECTIONS: readonly EmojiPickerSection[] = [
  { name: 'Frequently Used', icon: 'clock', emoji: [{ value: '😂', name: 'joy' }, { value: '🎉', name: 'tada' }] },
  ...SERVERS.map((name) => ({ name, server: { name, iconUrl: `/images/servers/${name.toLowerCase().replace(' ', '-')}.webp` }, locked: true, emoji: EMOJI })),
  ...EMOJI_PICKER_SECTIONS,
];

export default function EmojiPickerLocked() {
  return (
    <div className="grid w-[530px] gap-4 px-4 py-4">
      <ExpressionPicker tab="emoji">
        <EmojiPicker sections={SECTIONS} />
      </ExpressionPicker>
      <ExpressionPicker tab="emoji" className="h-[340px]">
        <EmojiPicker sections={SECTIONS.slice(1, 3)} />
      </ExpressionPicker>
      <ExpressionPicker tab="emoji" className="h-[340px]">
        <EmojiPicker sections={SECTIONS.slice(-9)} defaultQuery="snail" />
      </ExpressionPicker>
    </div>
  );
}
