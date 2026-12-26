import { DirectMessageList, DirectMessageListGroup, DirectMessageListHeader, DirectMessageListItem, DirectMessageListLink, DirectMessageListSeparator } from '#components/direct-message-list';
import { QuickSwitcherButton } from '#components/quick-switcher';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png' };
const alex = { name: 'alex', avatar: '/avatars/2.png' };
const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function DirectMessageListBasic() {
  return (
    <div className="w-[240px] bg-dc-background-base-lowest">
      <DirectMessageList className="pb-4">
        <QuickSwitcherButton />
        <div className="pt-2">
          <DirectMessageListLink icon="friends" label="Friends" count={2} />
          <DirectMessageListLink icon="envelope" label="Message Requests" count={12} />
          <DirectMessageListLink icon="nitro-wheel" label="Nitro" />
          <DirectMessageListLink icon="shop" label="Shop" />
          <DirectMessageListLink icon="quests" label="Quests" />
          <DirectMessageListSeparator />
          <DirectMessageListHeader />
          <DirectMessageListItem user={neo} status="online" subtext="Minecraft" activityIcon="game-controller" />
          <DirectMessageListItem user={sam} status="idle" selected />
          <DirectMessageListItem user={alex} status="dnd" unread />
          <DirectMessageListGroup name="Movie club" users={[sam, neo]} memberCount={5} status="online" />
          <DirectMessageListItem user={bored} status="online" />
        </div>
      </DirectMessageList>
    </div>
  );
}
