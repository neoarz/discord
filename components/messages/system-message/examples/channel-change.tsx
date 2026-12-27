import { SystemMessage, SystemMessageLink } from '#components/system-message';

export default function SystemMessageChannelChange() {
  return (
    <div className="w-[560px] pb-4">
      <SystemMessage type="edit" time="11:20 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> changed the channel name: <strong className="font-bold">game-night</strong></SystemMessage>
      <SystemMessage type="edit" time="11:21 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> changed the group icon. <SystemMessageLink color="var(--dc-text-link)">Edit Group</SystemMessageLink></SystemMessage>
      <SystemMessage type="pin" time="11:22 AM"><SystemMessageLink>neo</SystemMessageLink> pinned <SystemMessageLink>a message</SystemMessageLink> to this channel. See all <SystemMessageLink>pinned messages</SystemMessageLink>.</SystemMessage>
      <SystemMessage type="join" time="11:23 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> has added <strong className="font-bold">Game Night #news</strong> to this channel. Its most important updates will show up here.</SystemMessage>
      <SystemMessage type="sync" time="11:24 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> has linked this channel to <strong className="font-semibold text-dc-text-strong">bored</strong>. Messages are now syncing. <SystemMessageLink>Learn More</SystemMessageLink></SystemMessage>
    </div>
  );
}
