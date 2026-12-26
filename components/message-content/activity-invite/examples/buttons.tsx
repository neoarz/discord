import { ActivityInvite } from '#components/activity-invite';
import { Icon } from '#components/icon';
import { Message } from '#components/message';

const NEO = { name: 'neo', avatar: '/avatars/neo.webp' };
const SAM = { name: 'sam', avatar: '/avatars/1.png' };

const INFO = (
  <>
    <span>Games</span>
    <span className="flex items-center gap-1 font-normal"><Icon name="compass" size={12} />in 1.2K servers</span>
  </>
);

export default function ActivityInviteButtons() {
  return (
    <div className="w-[480px] pb-4">
      <Message user={NEO} time="8:14 PM">
        <ActivityInvite title="bored" iconUrl="/avatars/bored.webp" colors={['#4b4d58', '#1b1c21']} info={INFO} actionLabel="Add App" />
      </Message>
      <Message user={SAM} time="8:40 PM">
        <ActivityInvite header="Game Invitation" title="Rocket League" iconUrl="/images/games/rocket-league.webp" colors={['#8a2a63', '#3a1a4d']} elapsed="12:04" details="Round 3 of 5" users={[NEO, SAM]} actionLabel="Joined" disabled />
      </Message>
    </div>
  );
}
