import { SystemMessage, SystemMessageLink, SystemMessageWave } from '#components/system-message';
import waveImage from '#assets/stickers/robo-nelly/wave.png';

export default function SystemMessageMembership() {
  return (
    <div className="w-[560px] pb-4">
      <SystemMessage type="join" time="11:20 AM" card={<SystemMessageWave sticker={waveImage} />}>Welcome, <SystemMessageLink>neo</SystemMessageLink>. We hope you brought pizza.</SystemMessage>
      <SystemMessage type="join" time="11:21 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> added <SystemMessageLink>alex</SystemMessageLink> to the group.</SystemMessage>
      <SystemMessage type="leave" time="11:22 AM"><SystemMessageLink color="#3bc487">sam</SystemMessageLink> removed <SystemMessageLink>alex</SystemMessageLink> from the group.</SystemMessage>
      <SystemMessage type="leave" time="11:23 AM"><SystemMessageLink>neo</SystemMessageLink> left the group.</SystemMessage>
      <SystemMessage type="friend" time="11:24 AM">You accepted <SystemMessageLink color="#3bc487">sam</SystemMessageLink>&apos;s friend request. They said: <span className="font-medium text-dc-text-strong">we met at game night</span></SystemMessage>
    </div>
  );
}
