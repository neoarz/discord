import { SystemMessage, SystemMessageLink, SystemMessagePollCard } from '#components/system-message';

export default function SystemMessagePollResult() {
  return (
    <div className="w-[560px] pb-4">
      <SystemMessage type="poll" time="11:20 AM" card={<SystemMessagePollCard answer="Mario Kart" emoji="🏎️" percent={67} />}><SystemMessageLink>neo</SystemMessageLink>&apos;s poll <SystemMessageLink>Which game on Friday?</SystemMessageLink> has closed.</SystemMessage>
      <SystemMessage type="poll" time="11:21 AM" card={<SystemMessagePollCard percent={50} />}><SystemMessageLink color="#3bc487">sam</SystemMessageLink>&apos;s poll <SystemMessageLink>Pizza or pasta?</SystemMessageLink> has closed.</SystemMessage>
      <SystemMessage type="poll" time="11:22 AM" card={<SystemMessagePollCard />}><SystemMessageLink color="#3bc487">sam</SystemMessageLink>&apos;s poll <SystemMessageLink>Early or late?</SystemMessageLink> has closed.</SystemMessage>
    </div>
  );
}
