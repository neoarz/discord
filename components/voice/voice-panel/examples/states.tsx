import { VoicePanel, VoicePanelAction, VoicePanelActions, type VoicePanelProps } from '#components/voice-panel';

const STATES: readonly Pick<VoicePanelProps, 'status' | 'quality' | 'noiseSuppression'>[] = [
  { status: 'connected', quality: 'average', noiseSuppression: true },
  { status: 'connected', quality: 'bad', noiseSuppression: false },
  { status: 'connecting' },
  { status: 'no-route' },
];

export default function VoicePanelStates() {
  return (
    <div className="w-[376px] grid gap-2">
      {STATES.map((state, index) => <VoicePanel key={index} channelName="Lounge" serverName="Game Night" className="rounded-[8px] border bg-dc-background-base-low" {...state} />)}
      <VoicePanel channelName="sam" status="video-connected" className="rounded-[8px] border bg-dc-background-base-low">
        <VoicePanelActions>
          <VoicePanelAction icon="video" label="Turn Off Camera" selected />
          <VoicePanelAction icon="screen-arrow" label="Share Your Screen" selected />
          <VoicePanelAction icon="activities-plus" label="Start An Activity" hovered />
          <VoicePanelAction icon="soundboard" label="Soundboard disabled when deafened" disabled />
        </VoicePanelActions>
      </VoicePanel>
    </div>
  );
}
