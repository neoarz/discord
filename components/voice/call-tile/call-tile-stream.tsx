import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '#utils';
import type { User } from '#components/avatar';
import { Badge } from '#components/badge';
import { Button, buttonVariants } from '#components/button';
import { Icon } from '#components/icon';
import { Popout } from '#components/popout';
import { Tooltip } from '#components/tooltip';
import { CallTileFrame, tileAction, type CallTileFrameProps } from './call-tile-frame';
import { CallTileHelpLink, CallTileMessage, CallTileName } from './call-tile-parts';
import streamEndedImage from '#assets/stream-ended.svg';
import streamHiddenImage from '#assets/stream-hidden.svg';
import streamPreviewImage from '#assets/stream-preview.svg';

export interface CallTileStreamProps extends CallTileFrameProps {
  /** The person who shares the screen. */
  user: User;
  /** The URL of a picture of the shared screen. It is dark until you watch. */
  image?: string;
  /** The resolution and frame rate before the Live badge, such as `1080p 60FPS`. Only drawn with `watching` and the size `md`. */
  quality?: string;
  /** Draws a message in place of the stream: it `ended`, it `failed` to start, you have `hidden` it, or you are connected via `console` and cannot watch. */
  state?: CallTileStreamState;
  /** The code on a failed stream or in the warning of a reduced stream. Codes 2002 and 2003 are for the viewer, 2004 and 2005 for the sender, 2006 for the network and 1001 for sound. */
  errorCode?: number;
  /** Called by the button "Close Stream" of the states `ended` and `failed`. */
  onClose?: () => void;
  /** Draws a yellow sign in the corner, for a stream with poor video or audio. */
  reduced?: boolean;
  /** The stream is the main tile of the call. This copy shows a screen icon in place of Watch Stream. */
  selected?: boolean;
  /** The stream comes from an Xbox. Draws its sign in place of the screen before the name. */
  xbox?: boolean;
  /** You compared the codes of this person. Draws a shield after the name. */
  verified?: boolean;
  /** You watch it, so the Live badge is shown. Otherwise there is a button to watch. */
  watching?: boolean;
  /** You muted the sound of the stream. The button to unmute then stays visible. */
  muted?: boolean;
  /** Called by the sound button, shown only while `watching`. The size `sm` shows it only when `muted`. */
  onToggleMute?: () => void;
  /** Called by the button that watches this stream beside the one already open. It is hidden while `watching`. */
  onAddStream?: () => void;
}

type CallTileStreamState = 'ended' | 'failed' | 'hidden' | 'console';

const REDUCED_QUALITY = "The stream you're viewing currently has reduced video or audio quality. This may be due to network conditions.";

export function CallTileStream({ user, image, quality, state, errorCode, onClose, reduced, selected, xbox, watching, muted, onToggleMute, onAddStream, size = 'md', ...props }: CallTileStreamProps) {
  const isWatched = watching && !state;
  const watch = !selected && <WatchButtons variant={state === 'hidden' ? 'secondary' : 'overlay-secondary'} onAddStream={onAddStream} />;
  const messages = {
    ended: <StreamEnded onClose={onClose} />,
    failed: <CallTileMessage title="Stream failed to start :(" errorCode={errorCode ?? 2001} action={selected ? undefined : 'Close Stream'} onAction={onClose}>Having issues with your stream? <CallTileHelpLink article="360040816151">Let us try to help.</CallTileHelpLink></CallTileMessage>,
    hidden: <CallTileMessage image={streamHiddenImage} title={<span className="@max-[195px]:hidden">This stream has been hidden.</span>}><span className="flex pt-2 @max-[195px]:pt-0">{watch}</span></CallTileMessage>,
    console: !selected && <StreamOnConsole />,
  } as const satisfies Record<CallTileStreamState, ReactNode>;
  return (
    <CallTileFrame
      aria-label={`Call tile, stream, ${user.name}`}
      size={size}
      selectedIcon={selected ? 'screen' : undefined}
      title={props.idle ? <></> : <><Icon name={xbox ? 'xbox-neutral' : 'screen'} size={16} className="shrink-0" /><CallTileName user={user} /></>}
      muted={muted}
      onToggleMute={isWatched ? onToggleMute : undefined}
      center={state ? messages[state] : !watching && <span className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">{watch}</span>}
      corner={(isWatched || reduced) && (
        <>
          {reduced && !selected && <StreamWarning code={errorCode ?? 2002} />}
          {isWatched && <CallTileLiveBadge reduced={reduced} quality={size === 'md' && !props.idle ? quality : undefined} />}
        </>
      )}
      {...props}
    >
      {(!state || state === 'console') && (image
        ? <img src={image} alt="" className={cn('size-full object-contain', !isWatched && 'opacity-15')} />
        : <img src={streamPreviewImage} alt="" className="size-full object-cover @max-[340px]:hidden" />)}
    </CallTileFrame>
  );
}

function StreamWarning({ code }: { code: number }) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const message = code === 1001 ? "Hey, something went wrong and we couldn't stream the sound from your application."
    : code === 2006 ? 'Your network connection may be causing a decrease in video and audio quality. To improve voice audio, disable the stream.'
    : code === 2004 || code === 2005 ? 'Your stream currently has reduced video or audio quality. This may be due to network conditions.'
    : REDUCED_QUALITY;

  return (
    <span
      onMouseEnter={() => {
        clearTimeout(timer.current);
        setHovered(true);
      }}
      onMouseLeave={() => { timer.current = setTimeout(() => setHovered(false), 250); }}
      onFocus={() => setFocused(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
    >
      <Popout
        side="bottom"
        align="start"
        open={hovered || focused}
        content={
          <div className="box-content w-[200px] rounded-[8px] bg-dc-background-surface-high px-3 py-2 text-[16px]/[16px] text-dc-text shadow-[inset_0_0_0_1px_var(--dc-border-subtle),var(--dc-shadow-high)]">
            {message}
            <div className="mt-2 text-[14px]/[18px] font-semibold text-dc-text-muted">Error: <CallTileHelpLink article="30952914470807">{String(code)}</CallTileHelpLink></div>
          </div>
        }
      >
        <span tabIndex={0} role="img" aria-label={`${message} Error: ${code}`} className="dc-focus-ring block rounded-full leading-none">
          <Icon name="circle-error" size={20} className="text-dc-yellow-300" />
        </span>
      </Popout>
    </span>
  );
}

function WatchButtons({ variant, onAddStream }: { variant: 'secondary' | 'overlay-secondary'; onAddStream?: () => void }) {
  return (
    <span className="flex items-center justify-center gap-2">
      <span className={cn(buttonVariants({ variant }), 'pointer-events-none @max-[195px]:h-8 @max-[195px]:min-w-15 @max-[195px]:px-[11px] @max-[195px]:text-[14px]/[18px]')}>
        <span className="@max-[175px]:hidden">Watch Stream</span>
        <span className="@[175px]:hidden">Watch</span>
      </span>
      {onAddStream && <Button variant={variant} icon="eye-plus" label="Start watching multiple streams" className="pointer-events-auto @max-[195px]:size-8 @max-[195px]:[&_svg]:size-4" onClick={tileAction(onAddStream)} />}
    </span>
  );
}

function StreamEnded({ onClose }: Pick<CallTileStreamProps, 'onClose'>) {
  return (
    <span className="pointer-events-none absolute inset-0 flex flex-wrap items-center justify-center overflow-hidden rounded-[8px] bg-[radial-gradient(100%_100%_at_50%_100%,var(--dc-modal-background)_60%,transparent_100%),linear-gradient(270deg,var(--dc-expressive-gradient-purple-start),var(--dc-expressive-gradient-purple-end))] p-1 text-center">
      <span className="w-full">
        <img src={streamEndedImage} alt="" className="hidden h-[134px] w-full object-contain @min-[550px]:mb-12 @min-[550px]:block @min-[1000px]:h-[185px]" />
        <span className="mb-6 block text-[16px]/[20px] font-medium text-dc-text-strong @min-[550px]:text-[20px]/[24px]">This stream has ended.</span>
        <Button variant="secondary" className="pointer-events-auto @max-[550px]:h-8 @max-[550px]:min-w-15 @max-[550px]:px-[11px] @max-[550px]:text-[14px]/[18px]" onClick={tileAction(onClose)}>Close Stream</Button>
      </span>
    </span>
  );
}

function StreamOnConsole() {
  return (
    <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
      <span className="px-2 text-center text-[16px]/[20px] font-semibold text-dc-text-overlay-light @max-[195px]:text-[14px]/[18px]">Unavailable while connected via console</span>
      <Tooltip label="Streams are not viewable while connected via console">
        <Icon name="screen-slash" size={24} className="pointer-events-auto text-dc-red-400 @max-[195px]:size-4" />
      </Tooltip>
    </span>
  );
}

const PILL_CLASS = 'flex h-4 items-center px-1.5 font-dc text-[12px]/[16px] font-semibold text-white uppercase';

export interface CallTileLiveBadgeProps {
  /** The resolution and frame rate before the word Live, such as `1080p 60FPS`. Source, high resolutions and 60 FPS get a Nitro icon, except at 5 FPS. */
  quality?: string;
  /** Dims the quality and explains the warning in a tooltip. */
  reduced?: boolean;
  /** More classes for the badge. */
  className?: string;
}

export function CallTileLiveBadge({ quality, reduced, className }: CallTileLiveBadgeProps) {
  if (!quality) return <Badge variant="notification" className={className}>Live</Badge>;
  const [resolution, fps] = quality.replace(/(\d+)\s+FPS/i, '$1FPS').split(/\s+(?=\d+FPS)/i);
  const premium = fps?.toUpperCase() !== '5FPS' && (/^(?:source|1080p|1440p|2160p|4K)$/i.test(resolution ?? '') || fps?.toUpperCase() === '60FPS');
  const label = reduced ? 'Experiencing reduced quality' : premium ? 'Nitro streaming quality' : 'Streaming quality';
  return (
    <span className={cn('flex items-center', className)}>
      <Tooltip label={label} side="bottom">
        <span className={cn(PILL_CLASS, 'gap-1 rounded-l-[16px] bg-dc-primary-500', reduced && 'text-dc-primary-300')}>
          {premium && <Icon name="nitro-wheel" size={14} className="text-white" />}
          <span>{resolution}</span>
          {fps && <span>{fps}</span>}
        </span>
      </Tooltip>
      <span className={cn(PILL_CLASS, 'rounded-r-[16px] bg-dc-badge-notification-background')}>Live</span>
    </span>
  );
}

