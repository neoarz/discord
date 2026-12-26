import { ChatBox } from '#components/chat-box';
import { VoiceRecorder } from '#components/voice-recorder';

/** Rounded, so that the server and the browser draw the same. */
const WAVEFORM = Array.from({ length: 64 }, (_, index) => Number(Math.abs(Math.sin(index * 0.7) * Math.cos(index * 0.13)).toFixed(2)));

export default function VoiceRecorderBasic() {
  return (
    <div className="w-[560px] py-4">
      <ChatBox voiceRecorder={<VoiceRecorder waveform={WAVEFORM} duration="0:07" />} />
      <ChatBox voiceRecorder={<VoiceRecorder waveform={WAVEFORM} duration="19:41" nearLimit />} />
      <ChatBox voiceRecorder={<VoiceRecorder waveform={WAVEFORM} duration="0:12" state="recorded" />} />
      <ChatBox voiceRecorder={<VoiceRecorder waveform={WAVEFORM} duration="0:04" state="recorded" progress={0.6} defaultPlaying />} />
    </div>
  );
}
