import { useId, type ComponentProps } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import { Tooltip } from '#components/tooltip';

const TYPES = {
  verified: { label: 'Verified', className: 'text-dc-green-360' },
  partner: { label: 'Discord Partner', className: 'text-dc-brand-500' },
  'verified-partner': { label: 'Verified & Partnered', className: 'text-dc-green-360' },
  staff: { label: 'Internal Employee (Staff)', className: 'text-dc-icon-muted' },
  hub: { label: 'Student Hub', className: 'text-white' },
  'verified-hub': { label: 'Verified Student Hub', className: 'text-white' },
  community: { label: 'Community Server', className: 'text-white dc-light:text-dc-primary-500' },
  discoverable: { label: 'Discoverable Server', className: '' },
} as const;

const HANDSHAKE = [
  'M10.5906 6.39993L9.19223 7.29993C8.99246 7.39993 8.89258 7.39993 8.69281 7.29993C8.59293 7.19993 8.39317 7.09993 8.29328 6.99993C7.89375 6.89993 7.5941 6.99993 7.29445 7.19993L6.79504 7.49993L4.29797 9.19993C3.69867 9.49993 2.99949 9.39993 2.69984 8.79993C2.30031 8.29993 2.50008 7.59993 2.99949 7.19993L5.99598 5.19993C6.79504 4.69993 7.79387 4.49993 8.69281 4.69993C9.49188 4.89993 10.0912 5.29993 10.5906 5.89993C10.7904 6.09993 10.6905 6.29993 10.5906 6.39993Z',
  'M13.4871 7.79985C13.4871 8.19985 13.2874 8.59985 12.9877 8.79985L9.89135 10.7999C9.29206 11.1999 8.69276 11.3999 7.99358 11.3999C7.69393 11.3999 7.49417 11.3999 7.19452 11.2999C6.39545 11.0999 5.79616 10.6999 5.29674 10.0999C5.19686 9.89985 5.29674 9.69985 5.39663 9.59985L6.79499 8.69985C6.89487 8.59985 7.09463 8.59985 7.19452 8.69985C7.39428 8.79985 7.59405 8.89985 7.69393 8.99985C8.09346 8.99985 8.39311 8.99985 8.69276 8.79985L9.39194 8.39985L11.3896 6.99985L11.6892 6.79985C12.1887 6.49985 12.9877 6.59985 13.2874 7.09985C13.4871 7.39985 13.4871 7.59985 13.4871 7.79985Z',
];

const ACCESS = {
  public: 'Anyone can join this server.',
  apply: 'People must submit an application to join.',
  invite: 'People with an invite link can join.',
} as const;

const GLOBE = [
  'M17.69 12A5.69 5.69 0 1 0 12 17.69V19a7 7 0 1 1 0-14 7 7 0 0 1 0 14v-1.31A5.69 5.69 0 0 0 17.69 12Z',
  'M13.87 12c0-1.79-.33-3.35-.81-4.4C12.52 6.41 12.05 6.3 12 6.3c-.05 0-.52.1-1.05 1.28a11.03 11.03 0 0 0-.82 4.41c0 1.79.33 3.35.82 4.4.53 1.18 1 1.29 1.05 1.29V19c-1.76 0-3.18-3.13-3.18-7S10.24 5 12 5c1.76 0 3.18 3.13 3.18 7s-1.42 7-3.18 7v-1.31c.05 0 .52-.1 1.06-1.28.48-1.06.8-2.62.8-4.41Z',
  'M17.73 11.32v1.32H6.27v-1.32h11.46Z',
];

export interface ServerBadgeProps {
  /** What Discord says about the server. It sets the sign, the color and the tooltip. */
  type: keyof typeof TYPES;
  /** The size in pixels. By default it is 16, 18 in a channel header and 20 in a server list tooltip. */
  size?: number;
  /** Who can join. It makes the tooltip say what kind of server it is, and adds this in words. */
  access?: keyof typeof ACCESS;
  /** The boosts of the server, for a line at the end of the tooltip. It also colors the star of `community`. */
  boosts?: {
    /** The boost level of the server. */
    readonly level: 1 | 2 | 3;
    /** How many boosts it has. */
    readonly count: number;
  };
  /** Classes for the badge. A text color replaces the color of the star. */
  className?: string;
}

export function ServerBadge({ type, access, boosts, size, className }: ServerBadgeProps) {
  const { label: name, className: starClass } = TYPES[type];
  const detailed = access || boosts;
  const tooltipClass = detailed ? 'p-0' : undefined;
  const badgeStyle = { width: size, height: size };
  const label = detailed ? <ServerBadgeTooltip type={type} access={access} boosts={boosts} /> : name;
  if (type === 'discoverable') {
    return (
      <Tooltip label={label} className={tooltipClass}>
        <svg role="img" aria-label={name} viewBox="0 0 24 24" style={badgeStyle} className={cn('inline size-[var(--dc-server-badge-size,16px)] shrink-0 fill-dc-badge-inverted-text align-middle', className)}>
          <path className="fill-dc-badge-inverted-background" d="M24 12c0 1.2-1.95 2.1-2.25 3.15-.3 1.05.6 3 0 3.9-.6.9-2.85.45-3.75 1.2-.9.75-1.2 2.7-2.25 3.15-1.05.45-2.55-1.2-3.75-1.2-1.2 0-2.7 1.5-3.75 1.2C7.2 23.1 6.9 20.85 6 20.25c-.9-.6-3-.3-3.75-1.2-.75-.9.3-2.7 0-3.9C1.95 13.95 0 13.2 0 12s1.95-2.1 2.25-3.15c.3-1.05-.6-3 0-3.9.6-.9 2.85-.45 3.75-1.2C6.9 3 7.2 1.05 8.25.6 9.3.15 10.8 1.8 12 1.8c1.2 0 2.7-1.5 3.75-1.2C16.8.9 17.1 3 18 3.75c.9.75 3 .3 3.75 1.2.75.9-.3 2.7 0 3.9.3 1.2 2.25 1.95 2.25 3.15Z" />
          {GLOBE.map((path) => <path key={path} d={path} />)}
        </svg>
      </Tooltip>
    );
  }
  if (type === 'hub' || type === 'verified-hub') {
    return <Tooltip label={label} className={tooltipClass}><span role="img" aria-label={name} style={badgeStyle} className={cn('inline-grid size-[var(--dc-server-badge-size,16px)] shrink-0 align-middle', starClass, className)}><Icon name="hub" className="size-full" /></span></Tooltip>;
  }
  const sign = size === undefined
    ? type === 'community' ? 'calc(var(--dc-server-badge-sign,12px) - 2px)' : 'var(--dc-server-badge-sign,10px)'
    : Math.floor(size * 0.75) - (type === 'community' ? 2 : 0);
  const signStyle = { width: sign, height: sign };
  return (
    <Tooltip label={label} className={tooltipClass}>
      <ServerBadgeStar aria-label={name} style={badgeStyle} boosted={type === 'community' && boosts !== undefined} className={cn(starClass, type === 'staff' && detailed && 'text-dc-green-360', className)}>
        {type === 'partner'
          ? <svg style={signStyle} className="fill-current" viewBox="0 0 16 16" aria-hidden>{HANDSHAKE.map((path) => <path key={path} d={path} />)}</svg>
          : type === 'community'
          ? <Icon name="home" style={signStyle} className={cn(!boosts && 'text-dc-primary-500 dc-light:text-white')} />
          : <Icon name={type === 'staff' ? 'staff-badge' : 'checkmark-small'} style={signStyle} />}
      </ServerBadgeStar>
    </Tooltip>
  );
}

function ServerBadgeTooltip({ type, access, boosts }: Pick<ServerBadgeProps, 'type' | 'access' | 'boosts'>) {
  const kind = TYPES[type].label;
  const staff = type === 'staff';
  const hasKind = type === 'community' || type === 'discoverable' || !access;
  return (
    <span className="block text-center text-[12px]/[16px] font-medium">
      <span className="block px-3 py-2">
        <span className="block font-semibold text-dc-interactive-text-active">{hasKind || staff ? kind : access === 'public' ? 'Discoverable Server' : 'Community Server'}</span>
        {(!hasKind || staff) && <span className="block text-dc-text-muted">{kind}</span>}
        {(staff || access) && <span className="block text-dc-text-muted">{access && !staff ? ACCESS[access] : kind}</span>}
      </span>
      {boosts && (
        <span className="flex rounded-b-[5px] bg-linear-to-r/srgb from-dc-premium-tier-2-purple to-[#e292aa] font-semibold text-white *:flex *:flex-1 *:items-center *:justify-center *:p-1">
          <span className="border-r border-dc-background-surface-high"><BoostGem />Level {boosts.level}</span>
          <span>{boosts.count} {boosts.count === 1 ? 'Boost' : 'Boosts'}</span>
        </span>
      )}
    </span>
  );
}

function BoostGem() {
  const id = useId();
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 17 22" fill="white" className="mt-0.5 -ms-1">
      <filter id={id} x="-3.5" y="-1" width="24" height="24" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
        <feOffset dy="1" />
        <feGaussianBlur stdDeviation="2" />
        <feColorMatrix result="shadow" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.14 0" />
        <feBlend in="SourceGraphic" in2="shadow" />
      </filter>
      <g filter={`url(#${id})`}>
        <path opacity="0.55" d="M8.49999 3.7998L4.85999 7.4398V12.5598L8.49999 16.1998L12.14 12.5598V7.4398L8.49999 3.7998ZM10.32 11.7998L8.49999 13.6265L6.67999 11.8065V8.19314L8.49999 6.37314L10.32 8.19314V11.7998Z" />
        <path opacity="0.8" d="M6.67999 8.19354V11.8069L8.49999 13.6269L10.32 11.8069V8.19354L8.49999 6.37354L6.67999 8.19354Z" />
        <path d="M8.5 3.7998V6.37314L10.32 8.19314L12.14 7.4398L8.5 3.7998Z" />
      </g>
    </svg>
  );
}

export interface ServerBadgeStarProps extends ComponentProps<'span'> {
  /** Fills the star with the purple and pink of a boosted server. */
  boosted?: boolean;
}

export function ServerBadgeStar({ boosted, className, children, ...props }: ServerBadgeStarProps) {
  const id = useId();
  return (
    <span role="img" className={cn('relative inline-grid size-[var(--dc-server-badge-size,16px)] shrink-0 place-items-center align-middle *:col-start-1 *:row-start-1', className)} {...props}>
      <svg className="size-full fill-current" viewBox="0 0 16 16" aria-hidden>
        {boosted && <linearGradient id={id} gradientTransform="rotate(45)"><stop stopColor="var(--dc-premium-tier-2-purple)" /><stop offset="1" stopColor="#e292aa" /></linearGradient>}
        <path fill={boosted ? `url(#${id})` : undefined} fillRule="evenodd" d="M5.53.432C6.28.182 7.2 1.232 8 1.232c.8 0 1.75-1 2.47-.8.72.2.91 1.64 1.53 2.09.62.45 2 .18 2.46.8.46.62-.23 1.84 0 2.59.23.75 1.54 1.3 1.54 2.09 0 .79-1.28 1.38-1.52 2.09-.24.71.44 2 0 2.59-.44.59-1.84.35-2.46.8-.62.45-.79 1.84-1.54 2.09-.75.25-1.67-.8-2.47-.8-.8 0-1.75 1-2.47.8-.72-.2-.92-1.64-1.54-2.09-.62-.45-2-.18-2.46-.8-.46-.62.23-1.84 0-2.59C1.31 9.342 0 8.792 0 8.002s1.28-1.38 1.52-2.09c.24-.71-.44-2 0-2.59.44-.59 1.85-.32 2.48-.8.63-.48.78-1.84 1.53-2.09Z" />
      </svg>
      <span className="text-white">{children}</span>
    </span>
  );
}
