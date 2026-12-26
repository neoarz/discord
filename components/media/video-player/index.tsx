import { useEffect, useRef, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '#utils';
import { AttachmentActions, AttachmentImageError } from '#components/attachment';
import { Icon } from '#components/icon';

/** What someone did with the controls. `time` is in seconds, and `volume` goes from 0 to 1, with 0 for muted. */
export type MediaAction =
  | { readonly type: 'play' | 'pause' | 'fullscreen' | 'download' }
  | { readonly type: 'seek'; readonly time: number }
  | { readonly type: 'volume'; readonly volume: number };

export interface VideoPlayerProps {
  /** The URL of the picture that stands for the video. */
  poster: string;
  /** The width in pixels. A [Clip](/components/clip) is 550 wide without it. At 250 or less, the time is left out. */
  width?: number;
  /** The height in pixels. A Clip is 309 high without it. */
  height?: number;
  /** The length in seconds. It is written as `0:48`, or as `-:--` without it, while Discord does not know it yet. */
  durationSeconds?: number;
  /** How many seconds were already seen. It sets the time and the blue part of the line. */
  currentTime?: number;
  /** Up to which second the video is loaded, as a lighter part of the line. */
  loadedTime?: number;
  /** `idle` is before the first play: only a large play button. `playing` hides the controls until you point at the video. `paused` always shows them. */
  defaultState?: 'idle' | 'playing' | 'paused';
  /** Shows the controls as if the pointer is over the video, for screenshots. */
  hovered?: boolean;
  /** Draws the download button in the corner while you point at the video. A Clip has none without it. */
  downloadable?: boolean;
  /** Drawn over the picture and under the controls, such as a [ClipHeader](/components/clip#clip-header-structure). */
  children?: ReactNode;
  /** Called when you use the controls or the download button. */
  onAction?: (action: MediaAction) => void;
  /** Classes for the box. */
  className?: string;
}

export function VideoPlayer({ poster, width = 400, height = 225, durationSeconds, currentTime = 0, loadedTime, defaultState = 'idle', hovered, downloadable = true, children, onAction, className }: VideoPlayerProps) {
  const [state, setState] = useState(defaultState);
  const [popCount, setPopCount] = useState(0);
  const [failedPoster, setFailedPoster] = useState<string>();
  if (failedPoster === poster) return <AttachmentImageError width={width} height={height} className={className} />;
  const isPlaying = state === 'playing';

  function setPlaying(playing: boolean) {
    setState(playing ? 'playing' : 'paused');
    if (state !== 'idle') setPopCount(popCount + 1);
    onAction?.({ type: playing ? 'play' : 'pause' });
  }

  return (
    <div
      data-discord-hovered={hovered || undefined}
      data-discord-playing={isPlaying || undefined}
      className={cn('group/video relative max-w-full overflow-hidden rounded-[8px] bg-dc-background-base-lower text-white select-none', className)}
      style={{ width, aspectRatio: `${width} / ${height}` }}
    >
      <img className="absolute inset-0 size-full object-contain" src={poster} alt="" onError={() => setFailedPoster(poster)} />
      {children}
      <div data-discord-theme="onyx">
        {state === 'idle' ? (
          <button type="button" aria-label="Play" className="group/play absolute inset-0 flex cursor-pointer items-center justify-center outline-none" onClick={() => setPlaying(true)}>
            <span className="rounded-full bg-black p-3 opacity-60 transition-opacity duration-250 group-hover/play:opacity-80 group-focus-visible/play:outline-4 group-focus-visible/play:outline-dc-focus-ring group-active/play:translate-y-px">
              <Icon name="play" className="relative left-px" />
            </span>
          </button>
        ) : (
          <VideoPlayerControls
            className={cn('absolute inset-x-0 bottom-[-10px] box-content bg-black/60 pb-2.5', isPlaying && 'transition-transform duration-200 not-group-dc-hover/video:translate-y-full')}
            playing={isPlaying}
            currentTime={currentTime}
            loadedTime={loadedTime}
            durationSeconds={durationSeconds}
            fullscreen
            showTime={width > 250}
            onPlayingChange={setPlaying}
            onAction={onAction}
          />
        )}
      </div>
      {popCount > 0 && <span key={popCount} aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 -mt-6 -ml-6 animate-dc-media-pop rounded-full bg-black/60 p-3 opacity-0"><Icon name={isPlaying ? 'play' : 'pause'} size={24} /></span>}
      {downloadable && <AttachmentActions visual className="group-dc-hover/video:opacity-100 group-has-[[data-discord-volume-open]]/video:hidden" onAction={() => onAction?.({ type: 'download' })} />}
    </div>
  );
}

export interface VideoPlayerControlsProps {
  /** Draws the pause button in place of the play button. */
  playing: boolean;
  /** The time in seconds. A new value replaces the place someone picked on the line. */
  currentTime: number;
  /** Up to which second it is loaded, as a lighter part of the line. */
  loadedTime?: number;
  /** The length in seconds. Once the time reaches it, the play button becomes a replay button. */
  durationSeconds?: number;
  /** Draws the full screen button at the end. */
  fullscreen?: boolean;
  /** Writes the time and the length before the line. */
  showTime?: boolean;
  /** Called by the play and pause buttons, with the new value for `playing`. */
  onPlayingChange: (playing: boolean) => void;
  /** Called when someone picks a place on the line, changes the volume or wants the full screen. */
  onAction?: (action: MediaAction) => void;
  /** Classes for the bar. */
  className?: string;
}

export function VideoPlayerControls({ playing, currentTime, loadedTime = 0, durationSeconds, fullscreen, showTime = true, onPlayingChange, onAction, className }: VideoPlayerControlsProps) {
  const [seek, setSeek] = useState<{ from: number; time: number }>();
  if (seek && seek.from !== currentTime) setSeek(undefined);
  const time = seek?.time ?? currentTime;
  const isEnded = durationSeconds !== undefined && time >= durationSeconds;
  const total = formatMediaTime(durationSeconds);
  return (
    <div className={cn('flex h-8 w-full items-center', className)}>
      {playing ? (
        <ControlButton label="Pause" className="mr-2 last:mr-0" onClick={() => onPlayingChange(false)}><Icon name="pause" /></ControlButton>
      ) : (
        <ControlButton label={isEnded ? 'Play again' : 'Play'} className="mr-2 last:mr-0" onClick={() => onPlayingChange(true)}>{isEnded ? <ReplayIcon /> : <Icon name="play" />}</ControlButton>
      )}
      {showTime && (
        <span className="m-1 shrink-0 font-dc-mono text-[12px]/[12px] font-medium whitespace-nowrap text-white">
          {formatMediaTime(durationSeconds === undefined ? undefined : time).padStart(total.length, '0')}<span className="mx-0.5">/</span>{total}
        </span>
      )}
      <TimeLine
        time={time}
        loadedTime={loadedTime}
        duration={durationSeconds ?? 0}
        onSeek={(value) => {
          setSeek({ from: currentTime, time: value });
          onAction?.({ type: 'seek', time: value });
        }}
      />
      <VideoPlayerVolume sliderClassName="left-2" buttonClassName={CONTROL_CLASS} onChange={(volume) => onAction?.({ type: 'volume', volume })} />
      {fullscreen && <ControlButton label="Full screen" onClick={() => onAction?.({ type: 'fullscreen' })}><Icon name="fullscreen-enter" /></ControlButton>}
    </div>
  );
}

const CONTROL_CLASS = 'dc-focus-ring block shrink-0 cursor-pointer rounded-[4px] p-1 text-dc-interactive-text-active hover:text-white active:translate-y-px';

function ControlButton({ label, className, ...props }: ComponentProps<'button'> & { label: string }) {
  return <button type="button" aria-label={label} className={cn(CONTROL_CLASS, className)} {...props} />;
}

function TimeLine({ time, loadedTime, duration, onSeek }: { time: number; loadedTime: number; duration: number; onSeek: (time: number) => void }) {
  const [preview, setPreview] = useState(0);
  const progress = duration > 0 ? Math.min(time / duration, 1) : 0;
  return (
    <span
      className="group/line relative mx-[7px] flex h-full min-w-0 flex-1 items-center"
      onPointerMove={({ currentTarget, clientX }) => {
        const { left, width } = currentTarget.getBoundingClientRect();
        setPreview(Math.min(1, Math.max(0, (clientX - left) / width)));
      }}
    >
      <span className="relative h-1.5 w-full rounded-[3px] group-has-[:focus-visible]/line:outline-2 group-has-[:focus-visible]/line:outline-dc-focus-ring group-hover/line:shadow-[0_1px_1px_#00000047]">
        <span className="absolute inset-y-0 -inset-x-[3px] rounded-[3px] bg-[#c9cace]/30" />
        {loadedTime > 0 && duration > 0 && <span className="absolute inset-y-0 -left-[3px] rounded-[3px] bg-white/30" style={{ width: `calc(6px + ${Math.min(loadedTime / duration, 1) * 100}%)` }} />}
        <span className="absolute inset-y-0 -left-[3px] rounded-[3px] bg-white/30 opacity-0 group-hover/line:opacity-100" style={{ width: `calc(6px + ${preview * 100}%)` }} />
        <span className="absolute inset-y-0 -left-[3px] rounded-[3px] bg-dc-brand-500" style={{ width: `calc(6px + ${progress * 100}%)` }}>
          <span className="absolute top-1/2 right-[-2px] size-2.5 -translate-y-1/2 scale-0 rounded-full bg-dc-brand-560 transition-transform duration-250 group-hover/line:scale-100 group-has-active/line:scale-100" />
        </span>
        <span className="absolute -top-7 -translate-x-1/2 rounded-[3px] bg-black px-2 text-[12px]/[18px] font-semibold whitespace-nowrap text-dc-primary-100 opacity-0 transition-opacity duration-200 ease-out before:absolute before:top-full before:left-1/2 before:-ml-[5px] before:border-[5px] before:border-transparent before:border-t-black group-hover/line:opacity-100 group-has-active/line:opacity-100" style={{ left: `${preview * 100}%` }}>
          {formatMediaTime(duration * preview)}
        </span>
      </span>
      <input
        type="range"
        aria-label="Seek"
        min={0}
        max={duration}
        step={0.01}
        value={time}
        className="absolute inset-0 m-0 size-full cursor-pointer appearance-none opacity-0 [&::-webkit-slider-thumb]:w-0 [&::-webkit-slider-thumb]:appearance-none"
        onChange={({ currentTarget }) => onSeek(currentTarget.valueAsNumber)}
      />
    </span>
  );
}

export interface VideoPlayerVolumeProps {
  /** The volume it starts with, from 0 to 1. The icon changes below 0.5 and at 0. */
  defaultVolume?: number;
  /** Keeps the slider open, for screenshots. */
  open?: boolean;
  /** Classes for the box around the button and the slider. */
  className?: string;
  /** Classes for the button. */
  buttonClassName?: string;
  /** Classes for the box of the slider above the button. */
  sliderClassName?: string;
  /** Called with the new volume, from 0 to 1. A muted one is 0. */
  onChange?: (volume: number) => void;
}

const LEAVE_DELAY = 150;
const VOLUME_STEP = 0.05;

export function VideoPlayerVolume({ defaultVolume = 1, open, className, buttonClassName, sliderClassName, onChange }: VideoPlayerVolumeProps) {
  const [volume, setVolume] = useState(defaultVolume);
  const [isMuted, setIsMuted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragged, setIsDragged] = useState(false);
  const [isAdjusted, setIsAdjusted] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const heard = isMuted ? 0 : volume;
  const icon = heard === 0 ? 'voice-x' : heard < 0.5 ? 'voice-low' : 'voice-normal';

  function change(next: number) {
    setVolume(Math.min(1, Math.max(0, next)));
    setIsMuted(next <= 0);
    onChange?.(Math.min(1, Math.max(0, next)));
  }

  function adjust(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape') setIsAdjusted(false);
    else if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    // The first press only opens the slider.
    else if (isAdjusted) change(volume + (event.key === 'ArrowUp' ? VOLUME_STEP : -VOLUME_STEP));
    else setIsAdjusted(true);
    event.preventDefault();
    event.stopPropagation();
  }

  return (
    <span
      className={cn('relative block shrink-0', className)}
      onPointerEnter={() => { clearTimeout(timer.current); setIsHovered(true); }}
      onPointerLeave={() => { clearTimeout(timer.current); timer.current = setTimeout(() => setIsHovered(false), LEAVE_DELAY); }}
      onBlur={() => setIsAdjusted(false)}
      onKeyDown={adjust}
    >
      {(open || isHovered || isDragged || isAdjusted) && (
        <span data-discord-volume-open className={cn('group/slider absolute bottom-full z-2 mb-1 block rounded-[8px] bg-black/68 px-1 py-[5px]', sliderClassName)}>
          <span className="relative block h-[78px] w-1.5 rounded-[3px] bg-[#c9cace]/30">
            <span className="absolute inset-x-0 bottom-0 rounded-[3px] bg-[#5865f2]" style={{ height: `calc(6px + (100% - 6px) * ${heard})` }}>
              <span className="absolute top-[-2px] left-1/2 size-2.5 -translate-x-1/2 scale-0 rounded-full bg-[#4654c0] transition-transform duration-250 group-hover/slider:scale-100" />
            </span>
          </span>
          <input
            type="range"
            aria-label="Control volume"
            tabIndex={-1}
            min={0}
            max={1}
            step="any"
            value={heard}
            className="absolute top-2 left-0 m-0 h-[72px] w-full cursor-pointer opacity-0 [direction:rtl] [writing-mode:vertical-lr]"
            onChange={({ currentTarget }) => change(currentTarget.valueAsNumber)}
            onPointerDown={() => setIsDragged(true)}
            onPointerUp={() => setIsDragged(false)}
            onPointerCancel={() => setIsDragged(false)}
          />
        </span>
      )}
      <button type="button" aria-label="Control volume" className={buttonClassName} onClick={() => { setIsMuted(!isMuted); onChange?.(isMuted ? volume : 0); }}><Icon name={icon} size={24} /></button>
    </span>
  );
}

export function formatMediaTime(seconds: number | undefined): string {
  if (seconds === undefined) return '-:--';
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

function ReplayIcon() {
  return <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12,5 L12,1 L7,6 L12,11 L12,7 C15.31,7 18,9.69 18,13 C18,16.31 15.31,19 12,19 C8.69,19 6,16.31 6,13 L4,13 C4,17.42 7.58,21 12,21 C16.42,21 20,17.42 20,13 C20,8.58 16.42,5 12,5 L12,5 Z" /></svg>;
}
