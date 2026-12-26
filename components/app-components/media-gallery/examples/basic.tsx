import { MediaGallery } from '#components/media-gallery';
import { Message } from '#components/message';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function MediaGalleryBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={bored} time="11:19 AM">
        <MediaGallery showAlt images={[{ src: '/images/media/lagoon.webp', description: 'Lagoon' }, '/images/media/city.webp', '/images/media/book-cart.webp']} />
      </Message>
      <Message user={bored} time="11:20 AM">
        <MediaGallery images={[{ src: '/images/media/party.webp', durationSeconds: 48 }, { src: '/images/media/candles.webp', spoiler: true }]} />
      </Message>
    </div>
  );
}
