import { SystemMessage, SystemMessageLink } from '#components/system-message';

export default function SystemMessageBoost() {
  return (
    <div className="w-[560px] pb-4">
      <SystemMessage type="boost" time="11:20 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> just boosted the server!</SystemMessage>
      <SystemMessage type="boost" time="11:21 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> just boosted the server <strong className="font-bold">3</strong> times!</SystemMessage>
      <SystemMessage type="boost" time="11:22 AM"><SystemMessageLink>neo</SystemMessageLink> just boosted the server! Game Night has achieved <strong className="font-bold">Level 1!</strong></SystemMessage>
    </div>
  );
}
