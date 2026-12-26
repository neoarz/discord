import { InviteEvent } from '#components/invite';
import { Message } from '#components/message';

const NEO = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function InviteEvents() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={NEO} time="8:14 PM">
        <InviteEvent
          title="Friday board games"
          description="We start with something short, then vote on the long one."
          time="Fri Dec 25th · 9:00 PM"
          user={NEO}
          interestedCount={14}
          serverName="Game Night"
          serverIcon="/images/servers/game-night.webp"
          location="Lounge"
          joined
          interested
        />
        <InviteEvent title="Speedrun relay" time="Live Now" state="live" interestedCount={52} serverName="Game Night" serverIcon="/images/servers/game-night.webp" location="Main stage" locationType="stage" joined />
      </Message>
    </div>
  );
}
