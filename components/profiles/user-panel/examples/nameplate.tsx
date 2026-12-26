import { UserPanel, UserPanelButton } from '#components/user-panel';
import cityscapeImage from '#assets/nameplates/cityscape.png';
import koiPondImage from '#assets/nameplates/koi-pond.png';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function UserPanelNameplate() {
  return (
    <div className="w-[312px] flow-root bg-dc-background-base-lowest">
      <UserPanel user={{ ...neo, nameStyle: { effect: 'gradient', colors: ['#ff9ed8', '#a8b3ff'] } }} subtext="Online" hoverSubtext="neo" nameplate={{ color: 'violet', image: cityscapeImage }}>
        <UserPanelButton icon="microphone" label="Mute" menuLabel="Input Options" />
        <UserPanelButton icon="headphones" label="Deafen" menuLabel="Output Options" />
        <UserPanelButton icon="settings" label="User Settings" />
      </UserPanel>
      <UserPanel user={neo} status="idle" subtext="Idle" hoverSubtext="neo" nameplate={{ color: 'teal', image: koiPondImage }}>
        <UserPanelButton icon="microphone-slash" label="Unmute" menuLabel="Input Options" muted />
        <UserPanelButton icon="headphones" label="Deafen" menuLabel="Output Options" />
        <UserPanelButton icon="settings" label="User Settings" />
      </UserPanel>
    </div>
  );
}
