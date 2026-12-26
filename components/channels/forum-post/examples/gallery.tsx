import { ForumPost } from '#components/forum-post';

const NEO = { name: 'neo', avatar: '/avatars/neo.png' };
const SAM = { name: 'sam', avatar: '/avatars/1.png' };
const ALEX = { name: 'alex', avatar: '/avatars/2.png' };
const PAINTING = { name: 'Painting', emoji: '🎨' };
const IMAGES = ['lagoon.png', 'plaza.png', 'book-cart.jpg', 'city.png', 'candles.webp', 'party.jpg'].map((file) => `/images/media/${file}`);

export default function ForumPostGallery() {
  return (
    <div className="grid w-[700px] grid-cols-2 items-start gap-4">
      <ForumPost layout="gallery" title="My first miniatures" user={NEO} time="4h ago" messageCount={18} unreadCount={3} unread new images={IMAGES} tags={[PAINTING]} reaction={{ emoji: '👍', count: 7 }} />
      <ForumPost layout="gallery" title="How do you store your dice?" user={SAM} time="1d ago" messageCount={9} content={'I have too many now.\n\n- A box for every color\n- One large jar\n- Under the couch\n\nWhat works for you?'} tags={[{ name: 'Question' }]} reaction={{ emoji: '🎲' }} />
      <ForumPost layout="gallery" type="media" title="The board in action" user={ALEX} time="2d ago" messageCount={3} images={IMAGES.slice(3, 4)} mediaType="video" typingUsers={[NEO]} />
      <ForumPost layout="gallery" type="media" title="The final round" user={SAM} time="2d ago" messageCount={40} images={IMAGES.slice(1, 4)} spoiler selected reaction={{ emoji: '👀', count: 21, selected: true }} />
    </div>
  );
}
