import { DirectMessageList, DirectMessageListGroup, DirectMessageListItem, DirectMessageListLink } from '#components/direct-message-list';
import koiPondImage from '#assets/nameplates/koi-pond.png';
import koiPondMoving from '#assets/nameplates/koi-pond-moving.webp';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png' };
const alex = { name: 'alex', avatar: '/avatars/2.png' };

export default function DirectMessageListStates() {
  return (
    <div className="w-[240px] bg-dc-background-base-lowest">
      <DirectMessageList className="py-2">
        <DirectMessageListLink icon="friends" label="Friends" selected />
        <DirectMessageListLink icon="shop" label="Shop" hovered />
        <DirectMessageListItem user={neo} status="online" subtext="Back in five minutes" hovered />
        <DirectMessageListItem user={{ ...sam, name: 'sam from the book club' }} status="idle" mark="pinned" />
        <DirectMessageListItem user={alex} status="dnd" muted unread />
        <DirectMessageListItem user={alex} status="offline" muted mark="blocked" />
        <DirectMessageListGroup name="Movie club" image="/images/servers/movie-club.webp" memberCount={5} unread />
        <DirectMessageListGroup name="neo, sam" users={[neo, sam]} memberCount={3} muted />
        <DirectMessageListGroup name="alex, sam" users={[alex, sam]} memberCount={3} typing />
        <DirectMessageListItem user={{ name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' }} status="online" showAppTag mentionCount={3} unread />
        <DirectMessageListItem user={sam} status="online" typing serverTag={{ name: 'GAME', badge: 'leaf' }} />
        <DirectMessageListItem user={neo} status="online" selected nameplate={{ color: 'cobalt', image: koiPondImage, movingImage: koiPondMoving }} />
        <DirectMessageListItem user={neo} status="online" hovered nameplate={{ color: 'cobalt', image: koiPondImage, movingImage: koiPondMoving }} />
        <DirectMessageListItem user={alex} status="online" onWave={() => {}} />
        <DirectMessageListItem user={{ name: 'Discord', avatar: '/avatars/0.png' }} official />
      </DirectMessageList>
    </div>
  );
}
