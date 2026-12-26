import { QuestBar } from '#components/quest-bar';
import { UserPanel, UserPanelButton } from '#components/user-panel';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function UserPanelQuest() {
  return (
    <div className="w-[312px] flow-root bg-dc-background-base-lowest">
      <UserPanel
        user={neo}
        subtext="Online"
        hoverSubtext="neo"
        above={<QuestBar name="Fortnite" logo="FORTNITE" image="/images/games/fortnite-art.webp" description="Play Fortnite for 15 minutes with your Discord client open to unlock 700 Orbs." state="accepted" progress={42} />}
      >
        <UserPanelButton icon="microphone" label="Mute" menuLabel="Input Options" />
        <UserPanelButton icon="headphones" label="Deafen" menuLabel="Output Options" />
        <UserPanelButton icon="settings" label="User Settings" />
      </UserPanel>
    </div>
  );
}
