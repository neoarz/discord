import { InviteFriend, InviteGroup } from '#components/invite';
import { Message } from '#components/message';

const NEO = { name: 'neo', avatar: '/avatars/neo.webp' };
const SAM = { name: 'sam', avatar: '/avatars/1.png' };
const ALEX = { name: 'alex', avatar: '/avatars/2.png' };

export default function InviteGroups() {
  return (
    <div className="w-[560px] shrink-0 pb-4">
      <Message user={NEO} time="8:14 PM">
        <InviteGroup name="neo, sam, and alex" users={[NEO, SAM, ALEX]} />
        <InviteGroup name="Trip to the lake" iconUrl="/images/media/lagoon.webp" users={[NEO, SAM, ALEX, { name: 'kim', avatar: '/avatars/0.png' }]} joined />
        <InviteFriend user={NEO} username="neoarz" />
      </Message>
    </div>
  );
}
