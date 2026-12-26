import { EMOJI_PICKER_SECTIONS, EmojiPicker, type EmojiPickerSection } from '#components/emoji-picker';

const SECTIONS: readonly EmojiPickerSection[] = [
  { name: 'Frequently Used', icon: 'clock', emoji: [{ value: '😂', name: 'joy' }, { value: '👍', name: 'thumbsup', skinTones: true }, { value: '🎉', name: 'tada' }] },
  ...EMOJI_PICKER_SECTIONS,
];

export default function EmojiPickerReactions() {
  return (
    <div className="w-[530px] py-4 grid gap-4 px-4">
      <EmojiPicker type="reaction" sections={SECTIONS} defaultCollapsed={['People']} defaultSkinTone="medium" defaultSkinTonesOpen />
      <EmojiPicker type="reaction" className="h-[250px]" sections={SECTIONS} defaultQuery="wave" defaultInspected="wave" defaultSkinTone="medium" />
      <EmojiPicker type="reaction" className="h-[200px]" sections={SECTIONS} defaultQuery="qwerty" />
      <EmojiPicker type="reaction" className="mt-4 mb-10 h-[250px]" sections={SECTIONS} superReaction />
    </div>
  );
}
