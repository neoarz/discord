import { EMOJI_PICKER_SECTIONS, EmojiPicker, type EmojiPickerSection } from '#components/emoji-picker';
import { ExpressionPicker } from '#components/expression-picker';

const GAME_NIGHT: EmojiPickerSection = {
  name: 'Game Night',
  server: { name: 'Game Night', iconUrl: '/images/servers/game-night.webp' },
  emoji: [
    { value: '/images/emoji/capybara.png', name: 'capybara', tag: 'popular' },
    { value: '/images/emoji/duck.png', name: 'cool_duck', tag: 'new' },
    { value: '/images/emoji/donut.png', name: 'donut' },
    { value: '/images/emoji/snail.png', name: 'snail_eyes' },
    { value: '/images/emoji/cat.png', name: 'judging_cat' },
    { value: '/images/emoji/disco.png', name: 'disco' },
  ],
};

const SECTIONS: readonly EmojiPickerSection[] = [
  { ...GAME_NIGHT, name: 'Top Emoji in Game Night', top: true },
  { name: 'Favorites', icon: 'star', emoji: [{ value: '🎲', name: 'game_die', favorite: true }, { value: '/images/emoji/capybara.png', name: 'capybara', favorite: true }] },
  { name: 'Frequently Used', icon: 'clock', emoji: [{ value: '😂', name: 'joy' }, { value: '👍', name: 'thumbsup', skinTones: true }, { value: '🎉', name: 'tada' }, { value: '👀', name: 'eyes' }, { value: '❤️', name: 'heart' }, { value: '😭', name: 'sob' }, { value: '🔥', name: 'fire' }] },
  GAME_NIGHT,
  { name: 'Music', server: { name: 'Music', iconUrl: '/images/servers/music.webp' }, locked: true, emoji: [{ value: '/images/emoji/cassette.png', name: 'cassette' }, { value: '/images/emoji/banana.png', name: 'banana' }, { value: '/images/emoji/plant.png', name: 'plant' }, { value: '/images/emoji/crane.png', name: 'crane' }] },
  ...EMOJI_PICKER_SECTIONS,
];

export default function EmojiPickerBasic() {
  return (
    <div className="w-[530px] py-4 px-4">
      <ExpressionPicker tab="emoji" className="h-[620px]">
        <EmojiPicker sections={SECTIONS} defaultInspected="capybara" />
      </ExpressionPicker>
    </div>
  );
}
