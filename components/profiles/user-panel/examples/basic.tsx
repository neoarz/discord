import { UserPanelButton, UserPanel } from '#components/user-panel';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function UserPanelBasic() {
  return (
    <div className="w-[312px] flow-root bg-dc-background-base-lowest">
      <UserPanel user={neo} subtext="Online" hoverSubtext="neo">
        <UserPanelButton icon="microphone" pushToTalk="idle" label="Mute" menuLabel="Input Options" />
        <UserPanelButton icon="headphones" label="Deafen" menuLabel="Output Options" />
        <UserPanelButton icon="settings" label="User Settings" />
      </UserPanel>
    </div>
  );
}
