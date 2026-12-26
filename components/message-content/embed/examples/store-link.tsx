import { Button } from '#components/button';
import { EmbedStore } from '#components/embed';
import { Message } from '#components/message';

export default function EmbedStoreLink() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:14 PM">
        <EmbedStore appName="bored" iconUrl="/avatars/bored.webp" title="bored Store" description="2 Subscriptions, 1 Item"><Button variant="primary" className="w-[124px]">Open Store</Button></EmbedStore>
      </Message>
    </div>
  );
}
