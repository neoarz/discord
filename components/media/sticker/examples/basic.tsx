import { Message } from '#components/message';
import { Sticker } from '#components/sticker';

export default function StickerBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:14 PM">
        <Sticker name="Wave" src="/images/stickers/wumpus-beyond/wave.webp" />
      </Message>
      <Message user={{ name: 'sam', avatar: '/avatars/1.png' }} time="8:15 PM" content="look who is here">
        <Sticker name="Hello" src="/images/stickers/melty-chihuahua/hello.webp" />
      </Message>
    </div>
  );
}
