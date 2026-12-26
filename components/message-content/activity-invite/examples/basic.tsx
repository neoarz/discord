import { ActivityInvite } from '#components/activity-invite';
import { Message } from '#components/message';

const NEO = { name: 'neo', avatar: '/avatars/neo.webp' };
const USERS = [NEO, { name: 'sam', avatar: '/avatars/1.png' }, { name: 'alex', avatar: '/avatars/2.png' }];

export default function ActivityInviteBasic() {
  return (
    <div className="w-[480px] pb-4">
      <Message user={NEO} time="8:14 PM">
        <ActivityInvite header="Game Invitation" title="Rocket League" iconUrl="/images/games/rocket-league.webp" colors={['#8a2a63', '#3a1a4d']} elapsed="12:04" details="Round 3 of 5" users={USERS} />
      </Message>
      <Message user={NEO} time="8:40 PM">
        <ActivityInvite header="Game Invitation" title="Minecraft" iconUrl="/images/games/minecraft.webp" colors={['#1f6b43', '#123a3a']} ended />
      </Message>
      <Message user={NEO} time="8:55 PM">
        <ActivityInvite header="Game Invitation" title="Minecraft" iconUrl="/images/games/minecraft.webp" colors={['#1f6b43', '#123a3a']} ended disabledReason="You cannot launch an activity here." />
      </Message>
    </div>
  );
}
