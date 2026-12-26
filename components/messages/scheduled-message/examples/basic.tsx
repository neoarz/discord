import { Message } from '#components/message';
import { ScheduledMessage, ScheduledMessageUnavailable } from '#components/scheduled-message';

const NEO = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function ScheduledMessageBasic() {
  return (
    <div className="w-[560px] px-4 pt-4">
      <ScheduledMessage name="general" icon="text" subtext="Game Night" iconUrl="/images/servers/game-night.webp" time="December 26, 2026 at 8:00 PM" attachmentCount={2}>
        <Message user={NEO} time="8:00 PM" content="Doors open **now**, come in!" />
      </ScheduledMessage>
      <ScheduledMessage type="direct-message" name="sam" iconUrl="/avatars/1.png" time="December 27, 2026 at 9:00 AM" error="Message could not be sent">
        <Message user={NEO} time="9:00 AM" content="Do you still have my charger?" />
      </ScheduledMessage>
      <ScheduledMessage type="direct-message" name="Trip to the lake" subtext="3 Members" iconUrl="/images/media/lagoon.webp" time="December 28, 2026 at 10:00 AM">
        <Message user={NEO} time="10:00 AM" content="We leave in an hour" />
      </ScheduledMessage>
      <ScheduledMessageUnavailable />
    </div>
  );
}
