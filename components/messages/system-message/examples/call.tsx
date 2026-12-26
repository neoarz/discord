import { SystemMessage, SystemMessageAction, SystemMessageLink } from '#components/system-message';

export default function SystemMessageCall() {
  return (
    <div className="w-[560px] pb-4">
      <SystemMessage type="call" time="11:20 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> started a call. <SystemMessageAction>Join the call</SystemMessageAction></SystemMessage>
      <SystemMessage type="call" time="11:21 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> started a call that lasted 42 minutes.</SystemMessage>
      <SystemMessage type="missed-call" time="11:22 AM">You missed a call from <SystemMessageLink>neo</SystemMessageLink> that lasted a few seconds.</SystemMessage>
      <SystemMessage type="voice" time="11:23 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> started <SystemMessageLink>a voice hangout</SystemMessageLink>.</SystemMessage>
      <SystemMessage type="stream" time="11:24 AM"><SystemMessageLink>neo</SystemMessageLink> is live! Now streaming Minecraft. <SystemMessageLink>Join Stream</SystemMessageLink></SystemMessage>
      <SystemMessage type="stream-ended" time="12:24 PM"><SystemMessageLink>neo</SystemMessageLink> was live for an hour in Lounge</SystemMessage>
    </div>
  );
}
