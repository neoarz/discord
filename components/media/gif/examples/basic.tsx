import { Gif } from '#components/gif';
import { Message } from '#components/message';

export default function GifBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:14 PM">
        <Gif src="/images/gifs/kitten.webp" width={300} height={224} defaultFavorite hovered />
      </Message>
      <Message user={{ name: 'sam', avatar: '/avatars/1.png' }} time="8:15 PM">
        <Gif src="/images/gifs/frog.webp" width={300} height={240} playing={false} />
      </Message>
    </div>
  );
}
