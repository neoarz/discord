import { SystemMessage, SystemMessageLink } from '#components/system-message';

export default function SystemMessageApplication() {
  return (
    <div className="w-[560px] pb-4">
      <SystemMessage type="join" time="11:20 AM"><SystemMessageLink>neo&apos;s</SystemMessageLink> application to <SystemMessageLink>Game Night</SystemMessageLink> was approved! Welcome!</SystemMessage>
      <SystemMessage type="leave" time="11:21 AM"><SystemMessageLink>neo&apos;s</SystemMessageLink> application to <SystemMessageLink>Game Night</SystemMessageLink> was rejected.</SystemMessage>
      <SystemMessage type="leave" time="11:22 AM"><SystemMessageLink>neo&apos;s</SystemMessageLink> application to <SystemMessageLink>Game Night</SystemMessageLink> has been withdrawn.</SystemMessage>
    </div>
  );
}
