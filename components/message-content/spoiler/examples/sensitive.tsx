import { AttachmentImage } from '#components/attachment';
import { Message } from '#components/message';
import { Spoiler } from '#components/spoiler';

export default function SpoilerSensitive() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={{ name: 'sam', avatar: '/avatars/1.png' }} time="8:14 PM">
        <Spoiler type="sensitive"><AttachmentImage src="/images/media/plaza.webp" width={260} /></Spoiler>
      </Message>
      <Message user={{ name: 'alex', avatar: '/avatars/2.png' }} time="8:16 PM">
        <Spoiler type="sensitive" defaultRevealed><AttachmentImage src="/images/media/candles.webp" width={400} /></Spoiler>
      </Message>
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:18 PM">
        <div className="flex gap-1">
          <Spoiler type="sensitive" grouped><AttachmentImage src="/images/media/lagoon.webp" width={200} /></Spoiler>
          <Spoiler type="obscured" grouped><AttachmentImage src="/images/media/city.webp" width={200} /></Spoiler>
        </div>
      </Message>
    </div>
  );
}
