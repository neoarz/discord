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
  /** Controls playback of a finished recording. Set false when playback ends. */
  playing?: boolean;
  /** Blinks the time red. Defaults to the final 30 seconds of a recording. */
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
export function VoiceRecorder({ waveform, duration, state = 'recording', progress, defaultPlaying = false, playing, nearLimit, onPlayingChange, onSeek, onStop, onDelete, onSend, className }: VoiceRecorderProps) {
  const [started, setStarted] = useState(defaultPlaying);
  const [isDragging, setDragging] = useState(false);
  const [seek, setSeek] = useState<{ from: number | undefined; progress: number }>();
  const isRecording = state === 'recording';
  if (seek && (isRecording || seek.from !== progress)) setSeek(undefined);
  const position = seek && seek.from === progress ? seek.progress : progress;
  const ended = !isDragging && position !== undefined && position >= 1;
  if (started && (isRecording || ended)) setStarted(false);
  const isPlaying = !ended && (playing ?? started);
  const [minutes = '0', seconds = '0'] = duration.split(':');
  const elapsed = Number(minutes) * 60 + Number(seconds);
  const warning = isRecording && (nearLimit ?? elapsed >= 1169.5);

  function togglePlaying() {
    if (ended) seekTo(0);
    if (playing === undefined) setStarted(!isPlaying);
    onPlayingChange?.(!isPlaying);
  }

  function seekTo(place: number, dragging = isDragging) {
    const finished = !dragging && place >= 1;
    if (finished && isPlaying) {
      setStarted(false);
      onPlayingChange?.(false);
    }
    const next = finished ? 0 : place;
    setSeek({ from: progress, progress: next });
    onSeek?.(next);
  }

  return (
    <div role="group" aria-label="Record Voice Message" className={cn('flex min-h-14 items-center gap-2 pr-3 text-dc-interactive-text', className)}>
      <div className="flex min-w-0 flex-1 items-center gap-4">
        {isRecording ? (
          <VoiceRecorderButton icon="stop" label="Stop" accessibleName="Stop Voice Message Recording" onClick={onStop} />
        ) : (
          <VoiceRecorderButton icon={isPlaying ? 'pause' : 'play'} label={isPlaying ? 'Pause' : 'Play'} accessibleName={isPlaying ? 'Pause voice message' : 'Play voice message'} active={isPlaying} onClick={togglePlaying} />
        )}
        <VoiceMessageWaveform
          waveform={waveform}
          mode={isRecording ? 'recording' : 'fluid'}
          progress={isRecording ? 1 : ended ? 0 : position}
          onSeek={isRecording ? undefined : seekTo}
          onDraggingChange={(dragging) => {
            setDragging(dragging);
            if (!dragging && position === 1) seekTo(1, false);
          }}
          className={cn('flex-1', isRecording ? 'mask-[linear-gradient(to_right,transparent,#000_12%)]' : 'ml-1')}
        />
        <span className="flex shrink-0 items-center gap-1 text-[14px]/[18px] font-normal">
          {isRecording && <span className="size-1 rounded-full bg-dc-text-feedback-critical" />}
          <span className={cn('min-w-8 tabular-nums', 'text-dc-text', warning && ['animate-[dc-recorder-warning_1s_steps(1)_infinite] motion-reduce:[animation-duration:2s]', elapsed >= 1184.5 && 'motion-safe:[animation-duration:500ms]'])}>{duration}</span>
        </span>
      </div>
      <span className="h-[22px] w-px shrink-0 bg-dc-border-subtle" />
      <VoiceRecorderButton icon="trash" label="Delete" accessibleName="Delete Voice Message" onClick={onDelete} />
      <Tooltip label="Send"><ChatBoxSendButton label="Send Voice Message" className="dc-light:[--dc-send-active:var(--dc-brand-600)] dc-light:[--dc-send-hover:var(--dc-brand-560)] dc-light:[--dc-send-icon-hover:currentcolor]" onClick={onSend} /></Tooltip>
    </div>
  );
}

interface VoiceRecorderButtonProps {
  icon: IconName;
  label: string;
  accessibleName: string;
  active?: boolean;
  onClick?: () => void;
}

function VoiceRecorderButton({ icon, label, accessibleName, active, onClick }: VoiceRecorderButtonProps) {
  return (
    <Tooltip label={label}>
      <button type="button" aria-label={accessibleName} className={cn('dc-focus-ring flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] transition-colors duration-200 hover:bg-dc-interactive-background-selected hover:text-dc-interactive-text-active', active && 'text-dc-interactive-text-active')} onClick={onClick}>
        <Icon name={icon} size={20} />
      </button>
    </Tooltip>
  );
}
