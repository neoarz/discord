import { SystemMessage, SystemMessageLink } from '#components/system-message';

export default function SystemMessageDiscovery() {
  return (
    <div className="w-[560px] pb-4">
      <SystemMessage type="warning" time="11:20 AM"><SystemMessageLink>Game Night</SystemMessageLink> has failed Discovery activity requirements for 1 week. If it fails for 4 weeks in a row, it will be automatically removed from Discovery.</SystemMessage>
      <SystemMessage type="warning" time="11:21 AM"><SystemMessageLink>Game Night</SystemMessageLink> has failed Discovery activity requirements for 3 weeks in a row. If it fails for 1 more week, it will be removed from Discovery.</SystemMessage>
      <SystemMessage type="removed" time="11:22 AM"><SystemMessageLink>Game Night</SystemMessageLink> has been removed from Server Discovery because it no longer passes all the requirements. Check <SystemMessageLink>Server Settings</SystemMessageLink> for more details.</SystemMessage>
      <SystemMessage type="restored" time="11:23 AM">This server is eligible for Server Discovery again and has been automatically relisted!</SystemMessage>
    </div>
  );
}
