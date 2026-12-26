import { SystemMessage, SystemMessageLink } from '#components/system-message';
import { ThreadPreview } from '#components/thread-preview';

export default function SystemMessageThread() {
  return (
    <div className="w-[560px] pb-4">
      <SystemMessage type="thread" time="11:20 AM" thread={<ThreadPreview name="New rules" messageCount={8} />}><SystemMessageLink color="#3bc487">sam</SystemMessageLink> started a thread: <strong className="font-bold"><SystemMessageLink>New rules</SystemMessageLink></strong>. See all <SystemMessageLink>threads</SystemMessageLink>.</SystemMessage>
      <SystemMessage type="join" time="11:21 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> added <SystemMessageLink>alex</SystemMessageLink> to the thread.</SystemMessage>
      <SystemMessage type="leave" time="11:22 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> removed <SystemMessageLink>alex</SystemMessageLink> from the thread.</SystemMessage>
      <SystemMessage type="thread" time="11:23 AM">Sorry, we couldn&apos;t load the first message in this thread</SystemMessage>
    </div>
  );
}
