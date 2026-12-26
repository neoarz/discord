import type { ReactNode } from 'react';
import { cn } from '#utils';
import type { User } from '#components/avatar';
import { Badge } from '#components/badge';
import { Button, buttonVariants } from '#components/button';
import { Icon } from '#components/icon';
import { Tooltip } from '#components/tooltip';
import { CallTileFrame, type CallTileFrameProps } from './call-tile-frame';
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
  /** The number under "Stream failed to start :(". It needs the state `failed`. */
  errorCode?: number;
  /** Called by the button "Close Stream" of the states `ended` and `failed`. */
  onClose?: () => void;
  /** Draws a yellow sign in the corner, for a stream with poor video or audio. */
  reduced?: boolean;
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

export function CallTileStream({ user, image, quality, state, errorCode = 2001, onClose, reduced, xbox, watching, muted, onToggleMute, onAddStream, size = 'md', ...props }: CallTileStreamProps) {
  const isWatched = watching && !state;
  const watch = <WatchButtons variant={state === 'hidden' ? 'secondary' : 'overlay-secondary'} onAddStream={onAddStream} />;
  const messages = {
    ended: <StreamEnded onClose={onClose} />,
    failed: <CallTileMessage title="Stream failed to start :(" errorCode={errorCode} action="Close Stream" onAction={onClose}>Having issues with your stream? <CallTileHelpLink article="360040816151">Let us try to help.</CallTileHelpLink></CallTileMessage>,
    hidden: <CallTileMessage image={streamHiddenImage} title={<span className="@max-[195px]:hidden">This stream has been hidden.</span>}><span className="flex pt-2 @max-[195px]:pt-0">{watch}</span></CallTileMessage>,
    console: <StreamOnConsole />,
  } as const satisfies Record<CallTileStreamState, ReactNode>;
  return (
    <CallTileFrame
      aria-label={`Call tile, stream, ${user.name}`}
      size={size}
      title={<><Icon name={xbox ? 'xbox-neutral' : 'screen'} size={16} className="shrink-0" /><CallTileName user={user} /></>}
      muted={muted}
      onToggleMute={isWatched ? onToggleMute : undefined}
      center={state ? messages[state] : !watching && <span className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">{watch}</span>}
      corner={(isWatched || reduced) && (
        <>
          {reduced && <Tooltip label={REDUCED_QUALITY}><Icon name="circle-error" size={20} className="text-dc-yellow-300" /></Tooltip>}
          {isWatched && <CallTileLiveBadge quality={size === 'md' ? quality : undefined} />}
        </>
      )}
      {...props}
    >
      {(!state || state === 'console') && (image
        ? <img src={image} alt="" className={cn('size-full', isWatched ? 'object-contain' : 'object-cover', !watching && !state && 'opacity-15')} />
        : <img src={streamPreviewImage} alt="" className="size-full object-cover @max-[340px]:hidden" />)}
    </CallTileFrame>
  );
}

function WatchButtons({ variant, onAddStream }: { variant: 'secondary' | 'overlay-secondary'; onAddStream?: () => void }) {
  return (
    <span className="flex items-center justify-center gap-2">
      <span className={cn(buttonVariants({ variant }), 'pointer-events-none @max-[195px]:h-8 @max-[195px]:min-w-15 @max-[195px]:px-[11px] @max-[195px]:text-[14px]/[18px]')}>
        <span className="@max-[175px]:hidden">Watch Stream</span>
        <span className="@[175px]:hidden">Watch</span>
      </span>
      {onAddStream && <Button variant={variant} icon="eye-plus" label="Start watching multiple streams" className="pointer-events-auto @max-[195px]:size-8 @max-[195px]:[&_svg]:size-4" onClick={onAddStream} />}
    </span>
  );
}

function StreamEnded({ onClose }: Pick<CallTileStreamProps, 'onClose'>) {
  return (
    <span className="pointer-events-none absolute inset-0 flex flex-wrap items-center justify-center overflow-hidden rounded-[8px] bg-[radial-gradient(100%_100%_at_50%_100%,var(--dc-modal-background)_60%,transparent_100%),linear-gradient(270deg,var(--dc-expressive-gradient-purple-start),var(--dc-expressive-gradient-purple-end))] p-1 text-center">
      <span className="w-full">
        <img src={streamEndedImage} alt="" className="hidden h-[134px] w-full object-contain @min-[550px]:mb-12 @min-[550px]:block @min-[1000px]:h-[185px]" />
        <span className="mb-6 block text-[16px]/[20px] font-medium text-dc-text-strong @min-[550px]:text-[20px]/[24px]">This stream has ended.</span>
        <Button variant="secondary" size="sm" className="pointer-events-auto" onClick={onClose}>Close Stream</Button>
      </span>
    </span>
  );
}

function StreamOnConsole() {
  return (
    <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
      <span className="px-2 text-center text-[16px]/[20px] font-semibold text-dc-text-overlay-light @max-[195px]:text-[14px]/[18px]">Unavailable while connected via console</span>
      <Tooltip label="Streams are not viewable while connected via console">
        <Icon name="screen-slash" size={24} className="pointer-events-auto text-dc-text-overlay-light @max-[195px]:size-4" />
      </Tooltip>
    </span>
  );
}

const PILL_CLASS = 'flex h-4 items-center px-1.5 font-dc text-[12px]/[16px] font-semibold text-white uppercase';

export interface CallTileLiveBadgeProps {
  /** The resolution and frame rate before the word Live, such as `1080p 60FPS`. From 1080p or at 60 FPS it gets the Nitro icon. */
  quality?: string;
  /** More classes for the badge. */
  className?: string;
}

export function CallTileLiveBadge({ quality, className }: CallTileLiveBadgeProps) {
  if (!quality) return <Badge variant="notification" className={className}>Live</Badge>;
  const [resolution, fps] = quality.replace(/(\d+)\s+FPS/i, '$1FPS').split(/\s+(?=\d+FPS)/i);
  const premium = /(?:1080|1440|2160)p|4K|60\s*FPS/i.test(quality);
  return (
    <span className={cn('flex items-center', className)}>
      <span className={cn(PILL_CLASS, 'gap-1 rounded-l-[16px] bg-dc-primary-500')}>
        {premium && <Icon name="nitro-wheel" size={14} />}
        <span>{resolution}</span>
        {fps && <span>{fps}</span>}
      </span>
      <span className={cn(PILL_CLASS, 'rounded-r-[16px] bg-dc-badge-notification-background')}>Live</span>
    </span>
  );
}

