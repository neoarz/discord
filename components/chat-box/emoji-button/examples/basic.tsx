import { EmojiButton } from '#components/emoji-button';

export default function EmojiButtonBasic() {
  return (
    <div className="flex w-[240px] gap-4 p-4">
      <EmojiButton />
      <EmojiButton hovered />
      <EmojiButton open face={23} />
    </div>
  );
}
