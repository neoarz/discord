import { VoicePanel } from '#components/voice-panel';

export default function VoicePanelNoiseSuppression() {
  return (
    <div className="w-[424px] pt-20 pr-12">
      <VoicePanel channelName="Lounge" serverName="Game Night" noiseSuppression="stopped" className="rounded-[8px] border bg-dc-background-base-low" />
    </div>
  );
}
