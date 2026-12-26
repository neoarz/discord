import { MediaGallery } from '#components/media-gallery';
import { Message } from '#components/message';

const bored = { name: 'bored', avatar: '/avatars/bored.png', app: 'verified' } as const;

export default function MediaGalleryBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={bored} time="11:19 AM">
        <MediaGallery showAlt images={[{ src: '/images/media/lagoon.png', description: 'Lagoon' }, '/images/media/city.png', '/images/media/book-cart.jpg']} />
      </Message>
      <Message user={bored} time="11:20 AM">
        <MediaGallery images={[{ src: '/images/media/party.jpg', durationSeconds: 48 }, { src: '/images/media/candles.webp', spoiler: true }]} />
      </Message>
    </div>
  );
}
