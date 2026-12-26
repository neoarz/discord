import { Message } from '#components/message';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };
const neo = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function EmojiBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={sam} time="11:45 AM" content="<:fire|🔥:> 👍🏽 🇳🇿 ❤️ and an icon <:lock:>" />
      <Message content="🔥 🎉 😂" />
      <Message user={neo} time="11:46 AM" content="ours are better <:capybara|/images/emoji/capybara.png:> <:cool_duck|/images/emoji/duck.png:>" />
      <Message content="<:capybara|/images/emoji/capybara.png:> <:donut|/images/emoji/donut.png:> <:judging_cat|/images/emoji/cat.png:>" />
    </div>
  );
}
