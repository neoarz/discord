import { Container } from '#components/container';
import { MediaGallery } from '#components/media-gallery';
import { Message } from '#components/message';
import { Section } from '#components/section';
import { Thumbnail } from '#components/thumbnail';

const bored = { name: 'bored', avatar: '/avatars/bored.png', app: 'verified' } as const;

export default function ContainerMedia() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={bored} time="11:20 AM">
        <Container accentColor="#5865f2">
          <Section accessory={<Thumbnail src="/avatars/neo.png" />}>{'### neo\nLevel **3**\n-# 765 total XP'}</Section>
          <MediaGallery images={['/images/media/lagoon.png', '/images/media/city.png', '/images/media/book-cart.jpg', '/images/media/candles.webp', '/images/media/party.jpg']} />
        </Container>
      </Message>
    </div>
  );
}
