import { SystemMessage, SystemMessageLink } from '#components/system-message';

export default function SystemMessageReport() {
  return (
    <div className="w-[560px] pb-4">
      <SystemMessage type="ban" time="11:20 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> banned <SystemMessageLink>alex</SystemMessageLink></SystemMessage>
      <SystemMessage type="kick" time="11:21 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> kicked <SystemMessageLink>alex</SystemMessageLink></SystemMessage>
      <SystemMessage type="timeout" time="11:22 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> timed out <SystemMessageLink>alex</SystemMessageLink></SystemMessage>
      <SystemMessage type="delete" time="11:23 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> deleted the message</SystemMessage>
      <SystemMessage type="resolved" time="11:24 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> resolved this flag</SystemMessage>
    </div>
  );
}
