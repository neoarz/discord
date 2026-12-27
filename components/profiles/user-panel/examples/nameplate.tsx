import { UserPanel, UserPanelButton } from '#components/user-panel';
import cityscapeImage from '#assets/nameplates/cityscape.png';
import cityscapeMoving from '#assets/nameplates/cityscape-moving.webp';
import koiPondImage from '#assets/nameplates/koi-pond.png';
import koiPondMoving from '#assets/nameplates/koi-pond-moving.webp';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function UserPanelNameplate() {
  return (
    <div className="w-[312px] flow-root bg-dc-background-base-lowest">
      <UserPanel user={{ ...neo, nameStyle: { effect: 'gradient', colors: ['#ff9ed8', '#a8b3ff'] } }} subtext="Online" hoverSubtext="neo" nameplate={{ color: 'violet', image: cityscapeImage, movingImage: cityscapeMoving }}>
        <UserPanelButton icon="microphone" label="Mute" menuLabel="Input Options" />
        <UserPanelButton icon="headphones" label="Deafen" menuLabel="Output Options" />
        <UserPanelButton icon="settings" label="User Settings" />
      </UserPanel>
      <UserPanel user={neo} status="idle" subtext="Idle" hoverSubtext="neo" nameplate={{ color: 'teal', image: koiPondImage, movingImage: koiPondMoving }}>
        <UserPanelButton icon="microphone-slash" label="Unmute" menuLabel="Input Options" muted />
        <UserPanelButton icon="headphones" label="Deafen" menuLabel="Output Options" />
        <UserPanelButton icon="settings" label="User Settings" />
      </UserPanel>
    </div>
  );
}
