import { SystemMessage, SystemMessageLink } from '#components/system-message';
import { ThreadPreview } from '#components/thread-preview';

export default function SystemMessageTypes() {
  return (
    <div className="w-[560px] pb-4">
      <SystemMessage type="join" time="11:41 AM"><SystemMessageLink>neo</SystemMessageLink> just showed up!</SystemMessage>
      <SystemMessage type="boost" time="11:42 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> just boosted the server!</SystemMessage>
      <SystemMessage type="pin" time="11:43 AM"><SystemMessageLink>neo</SystemMessageLink> pinned <SystemMessageLink>a message</SystemMessageLink> to this channel. See all <SystemMessageLink>pinned messages</SystemMessageLink>.</SystemMessage>
      <SystemMessage type="thread" time="11:44 AM" thread={<ThreadPreview name="New rules" messageCount={8} />}><SystemMessageLink>sam</SystemMessageLink> started a thread: <SystemMessageLink>New rules</SystemMessageLink>. See all <SystemMessageLink>threads</SystemMessageLink>.</SystemMessage>
    </div>
  );
}
