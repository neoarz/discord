import { AttachmentImage } from '#components/attachment';
import { Embed } from '#components/embed';
import { Message } from '#components/message';
import { Spoiler } from '#components/spoiler';

export default function SpoilerBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:14 PM" content="do not look before you finish it">
        <Spoiler><AttachmentImage src="/images/media/candles.webp" width={220} /></Spoiler>
      </Message>
      <Message time="8:15 PM">
        <Spoiler className="rounded-[4px]"><Embed title="Chapter 12" description="The captain was the traitor all along, and the map was never real." /></Spoiler>
      </Message>
    </div>
  );
}
