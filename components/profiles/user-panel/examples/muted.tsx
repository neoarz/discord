import { ActivityLine } from '#components/activity-line';
import { UserPanel, UserPanelButton } from '#components/user-panel';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function UserPanelMuted() {
  return (
    <div className="w-[312px] flow-root bg-dc-background-base-lowest">
      <UserPanel user={neo} status="dnd" subtext={<ActivityLine emoji="🍜" text="Lunch, back at two" />} hoverSubtext="neo">
        <UserPanelButton icon="microphone-slash" label="Unmute" menuLabel="Input Options" muted />
        <UserPanelButton icon="headphones" label="Deafen" menuLabel="Output Options" />
        <UserPanelButton icon="settings" label="User Settings" />
      </UserPanel>
      <UserPanel user={neo} subtext={<ActivityLine activity="Minecraft" />} hoverSubtext="neo">
        <UserPanelButton icon="microphone-slash" label="Unmute" menuLabel="Input Options" muted />
        <UserPanelButton icon="headphones-slash" label="Undeafen" menuLabel="Output Options" muted />
        <UserPanelButton icon="settings" label="User Settings" />
      </UserPanel>
    </div>
  );
}
