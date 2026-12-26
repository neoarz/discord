import { SystemMessage, SystemMessageAction, SystemMessageLink } from '#components/system-message';

export default function SystemMessageServerSpace() {
  return (
    <div className="w-[560px] pb-4">
      <SystemMessage type="leaderboard" time="11:20 AM">A new leaderboard begins! Who will be this week’s winner with the most game days? So far <SystemMessageLink color="#3bc487">sam</SystemMessageLink> is in the lead. <SystemMessageAction>See the leaderboard</SystemMessageAction></SystemMessage>
      <SystemMessage type="whiteboard" time="11:21 AM">The whiteboard is active. <SystemMessageAction>Check it out</SystemMessageAction></SystemMessage>
    </div>
  );
}
