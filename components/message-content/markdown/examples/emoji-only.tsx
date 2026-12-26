import { Message } from '#components/message';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };

export default function MarkdownEmojiOnly() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={sam} time="11:36 AM" content="🍕 🎮 🎉" />
      <Message content="pizza 🍕 and games 🎮" />
    </div>
  );
}
