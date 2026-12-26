import { UserPanel, UserPanelButton } from '#components/user-panel';
import { VoicePanel, VoicePanelAction, VoicePanelActions } from '#components/voice-panel';

export default function VoicePanelBasic() {
  return (
    <div className="w-[376px] bg-dc-background-base-lowest">
      <UserPanel
        user={{ name: 'neo', avatar: '/avatars/neo.webp' }}
        subtext="Online"
        above={
          <VoicePanel channelName="Lounge" serverName="Game Night" ping={24} noiseSuppression>
            <VoicePanelActions>
              <VoicePanelAction icon="video" label="Turn On Camera" />
              <VoicePanelAction icon="screen-arrow" label="Share Your Screen" />
              <VoicePanelAction icon="activities-plus" label="Start An Activity" />
              <VoicePanelAction icon="soundboard" label="Open Soundboard" />
            </VoicePanelActions>
          </VoicePanel>
        }
      >
        <UserPanelButton icon="microphone" label="Mute" menuLabel="Input Options" />
        <UserPanelButton icon="headphones" label="Deafen" menuLabel="Output Options" />
        <UserPanelButton icon="settings" label="User Settings" />
      </UserPanel>
    </div>
  );
}
