import { useState } from 'react';
import { cn } from '#utils';
import { ChatBoxSendButton } from '#components/chat-box';
import { Icon, type IconName } from '#components/icon';
import { Tooltip } from '#components/tooltip';
import { VoiceMessageWaveform } from '#components/voice-message';

export interface VoiceRecorderProps {
  /** How loud the recording is over time: numbers from 0 to 1, evenly spread. */
  waveform: readonly number[];
  /** The length as you want it written, such as `0:07`. It does not count up. */
  duration: string;
  /** `recording` has a stop button and a red dot. `recorded` has a play button in place of it. */
  state?: 'recording' | 'recorded';
  /** How much you have listened to, from 0 to 1. Only used when `state` is `recorded`. */
  progress?: number;
  /** Starts with a pause button in place of play. Only used when `state` is `recorded`. */
  defaultPlaying?: boolean;
  /** Makes the length red, as shortly before the recording has to end. */
  nearLimit?: boolean;
  /** Called by the play and pause button with `true` when it starts to play. The button changes its icon itself. */
  onPlayingChange?: (playing: boolean) => void;
  /** Called with the picked place, from 0 to 1, when someone clicks or drags on the bars of a finished recording. The bars follow it themselves. */
  onSeek?: (progress: number) => void;
  /** Called by the stop button. Change `state` to `recorded` then. */
  onStop?: () => void;
  /** Called by the trash button. */
  onDelete?: () => void;
  /** Called by the send button. */
  onSend?: () => void;
  /** Classes for the row. */
  className?: string;
}

/** Pass it to `voiceRecorder` of a ChatBox. */
export function VoiceRecorder({ waveform, duration, state = 'recording', progress, defaultPlaying = false, nearLimit, onPlayingChange, onSeek, onStop, onDelete, onSend, className }: VoiceRecorderProps) {
  const [isPlaying, setIsPlaying] = useState(defaultPlaying);
  const [seek, setSeek] = useState<{ from: number | undefined; progress: number }>();
  if (seek && seek.from !== progress) setSeek(undefined);
  const isRecording = state === 'recording';

  function togglePlaying() {
    setIsPlaying(!isPlaying);
    onPlayingChange?.(!isPlaying);
  }

  function seekTo(place: number) {
    setSeek({ from: progress, progress: place });
    onSeek?.(place);
  }

  return (
    <div role="group" aria-label="Record Voice Message" className={cn('flex min-h-14 items-center gap-2 pr-3 text-dc-interactive-text', className)}>
      <div className="flex min-w-0 flex-1 items-center gap-4">
        {isRecording ? (
          <VoiceRecorderButton icon="stop" label="Stop" onClick={onStop} />
        ) : (
          <VoiceRecorderButton icon={isPlaying ? 'pause' : 'play'} label={isPlaying ? 'Pause' : 'Play'} onClick={togglePlaying} />
        )}
        <VoiceMessageWaveform
          waveform={waveform}
          progress={isRecording ? 1 : (seek?.progress ?? progress)}
          onSeek={isRecording ? undefined : seekTo}
          className={cn('flex-1', isRecording ? 'mask-[linear-gradient(to_right,transparent,#000_12%)]' : 'ml-1')}
        />
        <span className="flex shrink-0 items-center gap-1 text-[14px]/[18px] font-normal">
          {isRecording && <span className="size-1 rounded-full bg-dc-text-feedback-critical" />}
          <span className={cn('min-w-8 tabular-nums', nearLimit ? 'text-dc-text-feedback-critical' : 'text-dc-text')}>{duration}</span>
        </span>
      </div>
      <span className="h-[22px] w-px shrink-0 bg-dc-border-subtle" />
      <VoiceRecorderButton icon="trash" label="Delete" onClick={onDelete} />
      <Tooltip label="Send"><ChatBoxSendButton label="Send" className="dc-light:[--dc-send-active:var(--dc-brand-600)] dc-light:[--dc-send-hover:var(--dc-brand-560)] dc-light:[--dc-send-icon-hover:currentcolor]" onClick={onSend} /></Tooltip>
    </div>
  );
}

interface VoiceRecorderButtonProps {
  icon: IconName;
  label: string;
  onClick?: () => void;
}

function VoiceRecorderButton({ icon, label, onClick }: VoiceRecorderButtonProps) {
  return (
    <Tooltip label={label}>
      <button type="button" aria-label={label} className="dc-focus-ring flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] transition-colors duration-200 hover:bg-dc-interactive-background-selected hover:text-dc-interactive-text-active" onClick={onClick}>
        <Icon name={icon} size={20} />
      </button>
    </Tooltip>
  );
}
