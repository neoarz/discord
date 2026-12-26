import { SystemMessage, SystemMessageLink } from '#components/system-message';

export default function SystemMessageAppChange() {
  return (
    <div className="w-[560px] pb-4">
      <SystemMessage type="join" time="11:20 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> has added <SystemMessageLink>bored</SystemMessageLink> to the server.</SystemMessage>
      <SystemMessage type="join" time="11:21 AM"><SystemMessageLink>bored</SystemMessageLink> was added to the server.</SystemMessage>
    </div>
  );
}
