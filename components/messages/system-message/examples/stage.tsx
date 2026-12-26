import { SystemMessage, SystemMessageLink } from '#components/system-message';

export default function SystemMessageStage() {
  return (
    <div className="w-[560px] pb-4">
      <SystemMessage type="stage-start" time="11:20 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> started <strong className="font-bold">Questions and answers</strong></SystemMessage>
      <SystemMessage type="stage" time="11:21 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> changed the Stage topic: <strong className="font-bold">What to play next</strong></SystemMessage>
      <SystemMessage type="hand" time="11:22 AM"><SystemMessageLink>neo</SystemMessageLink> requested to speak.</SystemMessage>
      <SystemMessage type="speaker" time="11:23 AM"><SystemMessageLink>neo</SystemMessageLink> is now a speaker.</SystemMessage>
      <SystemMessage type="stage" time="11:24 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> ended <strong className="font-bold">What to play next</strong></SystemMessage>
    </div>
  );
}
