import { Message } from '#components/message';
import { VoiceMessage } from '#components/voice-message';

const WAVEFORM = [0.05, 0.2, 0.55, 0.8, 0.45, 0.6, 0.95, 0.7, 0.3, 0.1, 0.4, 0.75, 0.9, 0.5, 0.65, 0.35, 0.15, 0.5, 0.85, 0.6, 0.4, 0.7, 0.3, 0.08];

export default function VoiceMessageBasic() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="8:14 PM">
        <VoiceMessage waveform={WAVEFORM} durationSeconds={24} />
      </Message>
      <Message user={{ name: 'sam', avatar: '/avatars/1.png' }} time="8:15 PM">
        <VoiceMessage waveform={WAVEFORM.toReversed()} durationSeconds={24} currentTime={9} defaultPlaying />
      </Message>
      <Message user={{ name: 'alex', avatar: '/avatars/2.png' }} time="8:17 PM">
        <VoiceMessage waveform={WAVEFORM} durationSeconds={4} currentTime={2} />
      </Message>
    </div>
  );
}
