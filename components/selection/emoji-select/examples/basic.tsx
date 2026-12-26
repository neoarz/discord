import { EmojiSelect } from '#components/emoji-select';

export default function EmojiSelectBasic() {
  return (
    <div className="w-[320px] grid gap-4 p-6">
      <div className="flex gap-2">
        <EmojiSelect />
        <EmojiSelect hovered />
        <EmojiSelect emoji="🎲" />
        <EmojiSelect disabled />
      </div>
      <EmojiSelect variant="field" />
      <EmojiSelect variant="field" emoji="🎲" name="game_die" hovered onRemove={() => {}} />
    </div>
  );
}
