import { Container } from '#components/container';
import { MediaGallery } from '#components/media-gallery';
import { Message } from '#components/message';
import { Section } from '#components/section';
import { Thumbnail } from '#components/thumbnail';

const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function ContainerMedia() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={bored} time="11:20 AM">
        <Container accentColor="#5865f2">
          <Section accessory={<Thumbnail src="/avatars/neo.webp" />}>{'### neo\nLevel **3**\n-# 765 total XP'}</Section>
          <MediaGallery images={['/images/media/lagoon.webp', '/images/media/city.webp', '/images/media/book-cart.webp', '/images/media/candles.webp', '/images/media/party.webp']} />
        </Container>
      </Message>
    </div>
  );
}
