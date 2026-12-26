import { ForumPost } from '#components/forum-post';

const NEO = { name: 'neo', avatar: '/avatars/neo.webp' };
const SAM = { name: 'sam', avatar: '/avatars/1.png' };
const TAGS = [{ name: 'Strategy', emoji: '🧩' }, { name: 'Question' }, { name: 'Party games', emoji: '🎉' }, { name: 'Solo' }, { name: 'Two players' }];

export default function ForumPostStates() {
  return (
    <div className="grid w-[648px] gap-4">
      <ForumPost title="Hovered, with more tags than fit" user={NEO} content="The rest is in the tooltip" time="2h ago" messageCount={4} tags={TAGS} filteredTags={['Question']} hovered />
      <ForumPost title="Open beside the list" user={SAM} content="The ending of the campaign, do not look" time="5h ago" messageCount={9} unread images={['/images/media/candles.webp']} spoiler selected />
      <ForumPost title="The scary chapter" user={NEO} content="You have to confirm your age to see it" time="7d ago" messageCount={2} images={['/images/media/candles.webp']} sensitive="age" />
      <ForumPost title="House rules" user={SAM} time="8d ago" messageCount={31} state="deleted" />
      <ForumPost title="Trading cards" user={SAM} time="9d ago" messageCount={6} state="blocked" />
      <ForumPost title="Dice collection" user={SAM} time="9d ago" messageCount={6} state="ignored" />
    </div>
  );
}
