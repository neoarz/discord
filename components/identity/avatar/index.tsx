import { useSyncExternalStore, type ComponentProps } from 'react';
import { cn } from '#utils';
import type { DisplayNameStyle } from '#components/display-name';
import { Tooltip } from '#components/tooltip';

export { useAvatarColor } from './avatar-color';

const STATUS_CLASS = {
  online: 'bg-dc-avatar-status-online',
  idle: 'bg-dc-avatar-status-idle',
  dnd: 'bg-dc-avatar-status-dnd',
  offline: 'bg-dc-avatar-status-offline',
  streaming: 'bg-dc-platform-twitch',
} as const;

export type Status = keyof typeof STATUS_CLASS;

export interface User {
  /** The name that is shown for the person. */
  readonly name: string;
  /** The URL of their picture. */
  readonly avatar: string;
  /** Any CSS color for the name, usually the color of their highest role. Two or three colors make a gradient. */
  readonly color?: string | readonly string[];
  /** The Nitro style of the name: a font, and an effect with its colors. An effect replaces `color`. */
  readonly nameStyle?: DisplayNameStyle;
  /** Marks an app: `true` draws an app tag after the name, `verified` one with a check. */
  readonly app?: boolean | 'verified';
  /** The URL of the decoration that lies over their picture. */
  readonly decoration?: string;
  /** The moving version of the decoration, shown while you point at the row or message. */
  readonly movingDecoration?: string;
}

export const AVATAR_STATUS_LABELS = { online: 'Online', idle: 'Idle', dnd: 'Do Not Disturb', offline: 'Offline', streaming: 'Streaming' } as const satisfies Record<Status, string>;

const STATUS_HOLES: Readonly<Partial<Record<Status | 'mobile', string>>> = {
  idle: 'M-1 2a3 3 0 1 0 6 0a3 3 0 1 0-6 0z',
  dnd: 'M2 3a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2z',
  offline: 'M2 4a2 2 0 1 0 4 0a2 2 0 1 0-4 0z',
  streaming: 'M2.77 2 6.23 4 2.77 6z',
  mobile: 'M1 2h6v6H1zM3 10a1 1 0 1 0 2 0a1 1 0 1 0-2 0z',
};

const STATUS_SCALE = { dot: [1, 1], mobile: [1, 1.5], vr: [1.5, 1], typing: [2.5, 1] } as const;

const VR_PATH =
  'M8.46 8.64a1 1 0 0 1 1 1c0 .44-.3.8-.72.92l-.11.07c-.08.06-.2.19-.2.41a.99.99 0 0 1-.98.86h-.06a1 1 0 0 1-.94-1.05l.02-.32c.05-1.06.92-1.9 1.99-1.9ZM15.55 5a5.5 5.5 0 0 1 5.15 3.67h.3a2 2 0 0 1 2 2v3.18a2 2 0 0 1-2 1.99h-.2A4.54 4.54 0 0 1 16.55 19a4.45 4.45 0 0 1-3.6-1.83 1.2 1.2 0 0 0-1.9 0 4.44 4.44 0 0 1-3.9 1.82 4.54 4.54 0 0 1-3.94-3.15H3a2 2 0 0 1-2-2v-3.18c0-1.1.9-1.99 2-1.99h.3A5.5 5.5 0 0 1 8.46 5h7.09Zm-7.1 2C6.6 7 5.06 8.5 4.97 10.41l-.02.66v3.18c0 1.43 1.05 2.66 2.34 2.74.85.06 1.63-.32 2.14-1.01a3.2 3.2 0 0 1 2.57-1.3c1 0 1.97.48 2.57 1.3.5.69 1.3 1.08 2.14 1.01 1.3-.08 2.34-1.31 2.34-2.74l-.02-3.84a3.54 3.54 0 0 0-3.49-3.43H8.45Z';

interface Geometry {
  readonly maxSize: number;
  readonly dot: number;
  readonly gap: number;
  readonly offset: number;
}

const SMALLEST: Geometry = { maxSize: 20, dot: 6, gap: 2, offset: 0 };
const GEOMETRY: readonly Geometry[] = [
  SMALLEST,
  { maxSize: 24, dot: 8, gap: 3, offset: 0 },
  { maxSize: 32, dot: 10, gap: 3, offset: 0 },
  { maxSize: 48, dot: 12, gap: 4, offset: 0 },
  { maxSize: 56, dot: 14, gap: 4, offset: 2 },
  { maxSize: 80, dot: 16, gap: 6, offset: 4 },
  { maxSize: 96, dot: 20, gap: 8, offset: 6 },
  { maxSize: 120, dot: 24, gap: 8, offset: 8 },
  { maxSize: Infinity, dot: 30, gap: 10, offset: 10 },
];

const DECORATION_SCALE = 1.2;

export interface AvatarProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** The URL of the picture. It is cut to a circle. */
  src: string;
  /** The width and height in pixels. The status dot grows with it. */
  size?: number;
  /** Draws a dot in the bottom right corner, in the color of the status. Without it there is no dot. */
  status?: Status;
  /** Draws a phone in place of the dot. Only works with the status `online`, and not while `typing` is set. */
  mobile?: boolean;
  /** Draws a VR headset in place of the dot. Only works with the status `online`, and not while `typing` is set. It wins over `mobile`. */
  vr?: boolean;
  /** Draws a wider pill with three moving white dots in place of the dot, in the color of the status. Needs a `status`. */
  typing?: boolean;
  /** Draws a ring: green for someone who talks in a voice channel, blurple with `soundboard` for someone who plays a sound. */
  speaking?: boolean | 'soundboard';
  /** The URL of a picture that lies over the avatar and is a fifth larger. The status dot stays visible. */
  decoration?: string;
  /** The moving version of `decoration`. Pass it while the picture should move. With reduced motion the still picture stays. */
  movingDecoration?: string;
  /** Shows the name of the status in a tooltip when you point at the dot. */
  showStatusTooltip?: boolean;
}

function subscribeToMotion(update: () => void) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  reduced.addEventListener('change', update);
  window.addEventListener('focus', update);
  window.addEventListener('blur', update);
  return () => {
    reduced.removeEventListener('change', update);
    window.removeEventListener('focus', update);
    window.removeEventListener('blur', update);
  };
}

const skipMotion = () => () => {};

export function useAnimatedImage(still?: string, moving?: string) {
  const animate = useSyncExternalStore(
    moving ? subscribeToMotion : skipMotion,
    () => !!moving && document.hasFocus() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false,
  );
  return animate ? moving : still;
}

export function Avatar({ src, size = 32, status, mobile, vr, typing, speaking, decoration, movingDecoration, showStatusTooltip, className, style, onClick, onKeyDown, 'aria-label': label, ...props }: AvatarProps) {
  const { dot, gap, offset } = GEOMETRY.find(({ maxSize }) => size <= maxSize) ?? SMALLEST;
  const shape = statusShape(status, { mobile, vr, typing });
  const [width, height] = [dot * STATUS_SCALE[shape][0], dot * STATUS_SCALE[shape][1]];
  const right = offset - (shape === 'typing' ? (width - dot) / 2 : 0);
  const hole = { x: size - right - width - gap, y: size - offset - height - gap, width: width + gap * 2, height: height + gap * 2, radius: shape === 'mobile' ? (height + gap * 2) / 5 : dot / 2 + gap };
  const cutout = (scale: number) => (status ? cutoutMask(size, scale, hole) : undefined);
  const image = useAnimatedImage(decoration, movingDecoration);
  const statusName = status === 'online' && vr ? 'Online via VR' : status === 'online' && mobile ? 'Online via mobile' : status && AVATAR_STATUS_LABELS[status];
  const dotGraphic = status && <AvatarStatus status={status} mobile={mobile} vr={vr} typing={typing} size={dot} className="absolute" style={{ right, bottom: offset }} />;
  return (
    <span
      role={onClick ? 'button' : label ? 'img' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={label && statusName ? `${label}, ${statusName}` : label}
      className={cn('relative block shrink-0', onClick && 'dc-focus-ring cursor-pointer rounded-full', className)}
      style={{ width: size, height: size, ...style }}
      onClick={onClick}
      onKeyDown={onClick ? (event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented || (event.key !== 'Enter' && event.key !== ' ')) return;
        event.preventDefault();
        event.currentTarget.click();
      } : onKeyDown}
      {...props}
    >
      <img className="dc-picture size-full rounded-full object-cover" style={{ mask: cutout(1) }} src={src} alt="" />
      {speaking && <span className={cn('absolute inset-0 rounded-full', speaking === 'soundboard' ? 'shadow-[inset_0_0_0_2px_var(--dc-brand-500),inset_0_0_0_3px_var(--dc-background-base-lower)]' : 'shadow-[inset_0_0_0_2px_var(--dc-status-speaking),inset_0_0_0_3px_var(--dc-background-base-lower)]')} style={{ mask: cutout(1) }} />}
      {image && <span aria-hidden className="pointer-events-none absolute -inset-[10%] bg-cover" style={{ backgroundImage: `url("${image}")`, mask: cutout(DECORATION_SCALE) }} />}
      {status && showStatusTooltip ? <Tooltip label={AVATAR_STATUS_LABELS[status]}>{dotGraphic}</Tooltip> : dotGraphic}
    </span>
  );
}

export interface AvatarStatusProps extends Omit<ComponentProps<'span'>, 'children'>, Pick<AvatarProps, 'mobile' | 'vr' | 'typing'> {
  /** The color and shape of the dot. */
  status: Status;
  /** The width of the dot in pixels. A phone is as wide but taller, a headset is 1.5 times as wide, and the typing dots are 2.5 times as wide. */
  size?: number;
}

export function AvatarStatus({ status, mobile, vr, typing, size = 8, className, style, ...props }: AvatarStatusProps) {
  const shape = statusShape(status, { mobile, vr, typing });
  const [width, height] = STATUS_SCALE[shape];
  return (
    <span
      className={cn('flex shrink-0 items-center justify-center', STATUS_CLASS[status], className)}
      style={{
        width: size * width,
        height: size * height,
        borderRadius: shape === 'vr' ? undefined : shape === 'mobile' ? size * 0.1875 : size / 2,
        gap: size / 8,
        mask: statusMask(status, shape),
        ...style,
      }}
      {...props}
    >
      {typing && ['-1.2s', '-1.05s', '-0.9s'].map((animationDelay) => <span key={animationDelay} className="animate-dc-typing rounded-full bg-white" style={{ width: size / 2, height: size / 2, animationDelay }} />)}
    </span>
  );
}

type StatusShape = keyof typeof STATUS_SCALE;

function statusShape(status: Status | undefined, { mobile, vr, typing }: Pick<AvatarStatusProps, 'mobile' | 'vr' | 'typing'>): StatusShape {
  if (typing) return 'typing';
  if (status !== 'online') return 'dot';
  if (vr) return 'vr';
  return mobile ? 'mobile' : 'dot';
}

function statusMask(status: Status, shape: StatusShape): string | undefined {
  if (shape === 'vr') return svgMask(24, 16, VR_PATH, 4);
  const holes = shape === 'typing' ? undefined : STATUS_HOLES[shape === 'mobile' ? 'mobile' : status];
  const height = STATUS_SCALE[shape][1] * 8;
  return holes && svgMask(8, height, `M0 0h8v${height}H0z${holes}`);
}

interface Hole {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly radius: number;
}

function cutoutMask(size: number, scale: number, { x, y, width, height, radius }: Hole): string {
  const edge = (size * (scale - 1)) / 2;
  const full = size * scale;
  const arc = (dx: number, dy: number) => `a${radius} ${radius} 0 0 1 ${dx} ${dy}`;
  const [w, h] = [width - radius * 2, height - radius * 2];
  const box = `M${x + edge + radius} ${y + edge}h${w}${arc(radius, radius)}v${h}${arc(-radius, radius)}h${-w}${arc(-radius, -radius)}v${-h}${arc(radius, -radius)}z`;
  return svgMask(full, full, `M-${full}-${full}h${full * 3}v${full * 3}h-${full * 3}z${box}`);
}

function svgMask(width: number, height: number, path: string, top = 0): string {
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${top} ${width} ${height}"><path fill-rule="evenodd" d="${path}"/></svg>`)}") center / 100% 100%`;
}
