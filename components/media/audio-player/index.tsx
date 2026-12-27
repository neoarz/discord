import { cn } from '#utils';
import { AttachmentActions } from '#components/attachment';
import { useMediaPlayback, VideoPlayerControls, type MediaAction } from '#components/video-player';

export interface AudioPlayerProps {
  /** The file name with its ending, such as `night-drive.mp3`. */
  name: string;
  /** Where the name links to. */
  href?: string;
  /** The size as you want it written, such as `3.42 MB`. */
  fileSize: string;
  /** The length in seconds. It is written as `3:14`, or as `-:--` without it. */
  durationSeconds?: number;
  /** How many seconds were already heard. It sets the time and the blue part of the line. */
  currentTime?: number;
  /** Up to which second the file is loaded, as a lighter part of the line. */
  loadedTime?: number;
  /** Starts with the pause button in place of the play button. */
  defaultPlaying?: boolean;
  /** Shows the download button as if the pointer is over the player, for screenshots. */
  hovered?: boolean;
  /** Called when you use the controls or the download button. */
  onAction?: (action: MediaAction) => void;
  /** Classes for the box. */
  className?: string;
}

export function AudioPlayer({ name, href, fileSize, durationSeconds, currentTime = 0, loadedTime, defaultPlaying = false, hovered, onAction, className }: AudioPlayerProps) {
  const { state, time, setPlaying, act, onKeyDown } = useMediaPlayback(defaultPlaying ? 'playing' : 'paused', currentTime, durationSeconds, onAction);

  return (
    <div tabIndex={0} role="group" aria-label={name} onKeyDown={onKeyDown} data-discord-nonvisual data-discord-hovered={hovered || undefined} className={cn('dc-focus-ring group/audio relative [[data-discord-app-components]>&]:mt-2 [[data-discord-app-components]>[data-discord-nonvisual]+&]:mt-1 w-[432px] max-w-full rounded-[8px] border border-dc-border-subtle bg-dc-background-base-lower p-4 select-none', className)}>
      <div className="flex before:h-10 before:w-6 before:bg-(image:--dc-image-audio-file) before:bg-size-[100%_auto] before:bg-no-repeat">
        <div className="flex-auto overflow-hidden px-2 text-[16px]/[16px] whitespace-nowrap">
          <a href={href} className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline">{name}</a>
          <div className="truncate text-[12px]/[16px] font-medium text-dc-text-muted opacity-70">{fileSize}</div>
        </div>
      </div>
      <div data-discord-theme="onyx" className="mt-1 rounded-[8px] bg-black/40 text-white">
        <VideoPlayerControls playing={state === 'playing'} currentTime={time} loadedTime={loadedTime} durationSeconds={durationSeconds} onPlayingChange={setPlaying} onAction={act} />
      </div>
      <AttachmentActions className="group-dc-hover/audio:opacity-100 group-has-[[data-discord-volume-open]]/audio:hidden" onAction={() => onAction?.({ type: 'download' })} />
    </div>
  );
}
