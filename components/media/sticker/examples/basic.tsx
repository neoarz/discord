import { Message } from '#components/message';
import { Sticker } from '#components/sticker';
import helloImage from '#assets/stickers/melty-chihuahua/hello.png';
import waveImage from '#assets/stickers/wumpus-beyond/wave.png';

export default function StickerBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:14 PM">
        <Sticker name="Wave" src={waveImage} />
      </Message>
      <Message user={{ name: 'sam', avatar: '/avatars/1.png' }} time="8:15 PM" content="look who is here">
        <Sticker name="Hello" src={helloImage} />
      </Message>
    </div>
  );
}
