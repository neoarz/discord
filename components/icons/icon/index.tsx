import type { ComponentProps } from 'react';
import { cn } from '#utils';
import { ICON_PATHS, type IconPath } from './icon-paths';

export type IconName = keyof typeof ICON_PATHS;

export const ICON_NAMES = Object.keys(ICON_PATHS).filter(isIconName);

export function isIconName(name: string): name is IconName {
  return Object.hasOwn(ICON_PATHS, name);
}

/** Icons with a color of their own. A text color in `className` replaces it. */
const OWN_COLORS: Readonly<Partial<Record<IconName, string>>> = {
  'apple-brand-light': 'text-white',
  'battlenet-brand': 'text-[#009ae5]',
  'bluesky-brand': 'text-[#0085ff]',
  'connection-fine': 'text-dc-icon-feedback-positive',
  'connection-average': 'text-dc-icon-feedback-warning',
  'connection-bad': 'text-dc-icon-feedback-critical',
  'crunchyroll-brand-light': 'text-[#f78b24]',
  'epic-games-brand-dark': 'text-black',
  'experimental-graph-major-negative': 'text-dc-icon-feedback-critical',
  'experimental-graph-major-positive': 'text-dc-icon-feedback-positive',
  'experimental-web-badge': 'text-dc-icon-muted',
  'itch-brand': 'text-[#fa5c5c]',
  'league-of-legends-brand': 'text-[#cea146]',
  'mastodon-brand': 'text-black',
  'riot-games-brand': 'text-[#d22a36]',
  'roblox-brand-dark': 'text-black',
  'spotify-brand': 'text-[#1ed760]',
  'steam-brand-dark': 'text-[#231f20]',
  'steam-brand-light': 'text-white',
  subscription: 'text-dc-icon-strong',
  'x-neutral': 'text-[#4e5058]',
};

const WITH_CIRCLE: ReadonlySet<IconName> = new Set(['circle-check', 'circle-error', 'circle-information', 'circle-minus', 'circle-play', 'circle-plus', 'circle-question', 'circle-x']);

export interface IconProps extends ComponentProps<'svg'> {
  /** Discord's own name for the icon, in lowercase with hyphens, such as `bell-slash`. */
  name: IconName;
  /** The width and height, in pixels or as any CSS length. */
  size?: number | string;
  /** Any CSS color for the sign in a `circle-*` icon, such as the check in `circle-check`, or for the globe of `experimental-web-badge`. Other icons ignore it. */
  secondaryColor?: string;
}

export function Icon({ name, size = 24, secondaryColor, className, ...props }: IconProps) {
  const signColor = name === 'experimental-web-badge' ? (secondaryColor ?? '#fff') : undefined;
  const paths: readonly IconPath[] = ICON_PATHS[name];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden className={cn(OWN_COLORS[name], className)} {...props}>
      {secondaryColor && WITH_CIRCLE.has(name) && <circle cx="12" cy="12" r="10" fill={secondaryColor} />}
      {paths.map((path, index) => {
        if (typeof path === 'string') return <path key={index} d={path} fill={index > 0 ? signColor : undefined} />;
        const isEvenOdd = 'evenodd' in path;
        return <path key={index} d={isEvenOdd ? path.evenodd : path.d} fillRule={isEvenOdd ? 'evenodd' : undefined} fill={path.fill} fillOpacity={path.opacity} />;
      })}
    </svg>
  );
}

export function IconCircleCheck({ size = 24, className }: {
  /** The width and height in pixels. */
  size?: number;
  /** Its text color fills the circle. The check is always white. */
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <circle cx="12" cy="12" r="10" className="fill-white" />
      <path d={ICON_PATHS['circle-check'][0].evenodd} fillRule="evenodd" />
    </svg>
  );
}
