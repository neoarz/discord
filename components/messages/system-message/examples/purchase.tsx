import { SystemMessage, SystemMessageLink, SystemMessageThanksCard, SystemMessageWelcomeCard } from '#components/system-message';

export default function SystemMessagePurchase() {
  return (
    <div className="w-[560px] pb-4">
      <SystemMessage type="join" time="11:20 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> joined <strong className="font-bold">Regulars</strong> as a subscriber of <SystemMessageLink>Game Night</SystemMessageLink>!</SystemMessage>
      <SystemMessageWelcomeCard userName="sam" avatar="/avatars/1.png" />
      <SystemMessage type="join" time="11:21 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> renewed <strong className="font-bold">Regulars</strong> and has been a subscriber of <SystemMessageLink>Game Night</SystemMessageLink> for 6 months!</SystemMessage>
      <SystemMessage type="join" time="11:22 AM"><SystemMessageLink>neo</SystemMessageLink> has purchased <SystemMessageLink>Dice set</SystemMessageLink>!</SystemMessage>
      <SystemMessageThanksCard userName="neo" avatar="/avatars/neo.webp" />
      <SystemMessage type="subscription" time="11:23 AM"><SystemMessageLink>neo</SystemMessageLink> upgraded bored to premium for this server! 🎉</SystemMessage>
    </div>
  );
}
