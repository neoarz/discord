import { ForumPost } from '#components/forum-post';

const NEO = { name: 'neo', avatar: '/avatars/neo.webp' };
const SAM = { name: 'sam', avatar: '/avatars/1.png' };
const ALEX = { name: 'alex', avatar: '/avatars/2.png' };
const STRATEGY = { name: 'Strategy', emoji: '🧩' };
const PARTY = { name: 'Party games', emoji: '🎉' };
const QUESTION = { name: 'Question' };

export default function ForumPostBasic() {
  return (
    <div className="grid w-[648px] gap-4">
      <ForumPost title="Best openings for a four player game" user={NEO} content="I always start with the **east side** of the board, but last week it went wrong" time="4h ago" messageCount={18} unreadCount={3} unread tags={[STRATEGY, QUESTION]} reaction={{ emoji: '👍', count: 7, name: 'thumbsup' }} />
      <ForumPost title="Game night photos" user={SAM} content="Everything from last Friday in one place" time="1d ago" messageCount="50+" pinned tags={[PARTY]} images={['/images/media/party.webp']} reaction={{ emoji: '❤️', count: 12, selected: true }} />
      <ForumPost title="Which game should we try next?" user={ALEX} content="Vote with a reaction, the winner is on the table this weekend" time="Just now" messageCount={2} unread new reaction={{ emoji: '🎲' }} typingUsers={[NEO]} />
    </div>
  );
}
