import { EmojiPopout } from '#components/emoji-popout';

const MORE = ['duck', 'snail', 'donut', 'cat', 'disco', 'banana', 'crane', 'plant'].map((name) => ({ name, value: `/images/emoji/${name}.png` }));

export default function EmojiPopoutBasic() {
  return (
    <div className="w-[376px] py-4 grid gap-4 px-6">
      <EmojiPopout name="wave" value="👋" description="A default emoji. You can use this emoji everywhere on Discord." />
      <EmojiPopout
        name="capybara"
        value="/images/emoji/capybara.png"
        description="This emoji is from one of your servers. Type its name in the chat bar to use it."
        server={{ name: 'Game Night', iconUrl: '/images/servers/game-night.webp', joined: true }}
      />
      <EmojiPopout
        name="capybara"
        value="/images/emoji/capybara.png"
        description="Want to use this emoji everywhere? Join the server."
        actionLabel="Join Server"
        server={{ name: 'Game Night', iconUrl: '/images/servers/game-night.webp', onlineCount: 1284, badge: 'verified', more: MORE, onOpen: () => undefined }}
      />
    </div>
  );
}
