import type { ComponentProps } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { Icon } from '#components/icon';
import { ServerBadge, type ServerBadgeProps } from '#components/server-badge';
import { ServerIcon, serverInitials } from '#components/server-icon';
import { Skeleton } from '#components/skeleton';
import { Spinner } from '#components/spinner';
import studentHubImage from '#assets/student-hub.svg';

const SIZES = {
  sm: { card: 'h-[258px] w-50 cursor-default border-0 bg-dc-background-surface-high shadow-[var(--dc-shadow-border),var(--dc-shadow-high)] dc-light:shadow-[0_0_0_1px_color-mix(in_srgb,var(--dc-primary-300)_30%,transparent),0_4px_4px_0_#00000014] disabled:opacity-40', mask: 'bg-dc-background-mod-normal dc-light:bg-dc-background-surface-high', image: 'h-28', icon: '-bottom-[18px]', details: 'px-3 pt-7 pb-3', description: 'my-2 line-clamp-3 wrap-break-word' },
  md: { card: 'min-h-62 border-0 bg-dc-background-mod-normal disabled:*:opacity-50', mask: 'bg-dc-background-mod-normal', image: 'h-27', icon: '-bottom-[29px]', details: 'px-4 pt-[33px] pb-4', description: 'mt-1 mb-4 line-clamp-2' },
  lg: { card: 'h-[322px] disabled:opacity-50 enabled:group-dc-hover/preview:border-dc-border-strong enabled:group-dc-hover/preview:bg-dc-background-surface-high enabled:group-dc-hover/preview:shadow-dc-low', mask: 'bg-dc-background-base-low group-enabled/card:group-dc-hover/preview:bg-dc-background-surface-high', image: 'h-[146px]', icon: '-bottom-[23px]', details: 'px-4 pt-7 pb-4', description: 'mt-1 mb-4 line-clamp-3 text-ellipsis' },
} as const;

const INITIAL_SIZES = [16, 16, 14, 14, 12, 10, 8];
const PLACEHOLDER = 'motion-safe:animate-[dc-server-card-pulse_1.8s_ease-in-out_infinite]';
const CARD = 'rounded-[8px] border border-dc-border-subtle bg-dc-background-base-low font-dc text-dc-text';

export interface ServerCardProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** The bold line. It is cut off when it does not fit. */
  name: string;
  /** The text under the name, cut off after two lines in `md` and three in the other sizes. */
  description?: string;
  /** The URL of the server icon. Without it, `sm` and `md` draw the initials of the name, and `lg` the empty frame that Discord leaves there. */
  iconUrl?: string;
  /** The URL of the wide picture at the top. Without it, Discord's own pattern is drawn. */
  image?: string;
  /** The number after the green dot. */
  onlineCount?: number;
  /** The number after the gray dot, or after a person in `md`. */
  memberCount?: number;
  /** The sign before the name of a server Discord has checked, or of a Student Hub. */
  badge?: ServerBadgeProps['type'];
  /** `lg` is for the Discover page, `md` for a place beside an app, and `sm` for a row of 200 pixel cards. */
  size?: keyof typeof SIZES;
  /** Draws moving dots over the card while the server is being opened. `sm` becomes a placeholder. It cannot be clicked. */
  loading?: boolean;
  /** Draw the hover state, for screenshots. */
  hovered?: boolean;
  /** Open the server profile from the top corner of a large card. */
  onPreview?: () => void;
}

export function ServerCard({ name, description, iconUrl, image, onlineCount, memberCount, badge, size = 'lg', loading, hovered, onPreview, className, disabled, ...props }: ServerCardProps) {
  const look = SIZES[size];
  const small = size === 'sm';
  const initials = small && !iconUrl ? serverInitials(name) : undefined;
  const hub = size === 'lg' && (badge === 'hub' || badge === 'verified-hub');
  const banner = image ?? (hub ? studentHubImage : undefined);
  if (small && loading) return <Skeleton className={cn(CARD, look.card, PLACEHOLDER, className)} />;
  const dots = loading && <span className="absolute inset-0 grid place-items-center opacity-100!"><span className="grid size-12 place-items-center rounded-[8px] bg-dc-primary-800"><Spinner type="pulsing-ellipsis" /></span></span>;
  const card = (
    <button
      type="button"
      aria-label={size === 'md' ? 'Join the support server' : `View server, ${name}`}
      aria-busy={loading}
      disabled={disabled || loading}
      data-discord-hovered={hovered || undefined}
      className={cn(
        'group/card dc-focus-ring relative flex w-full cursor-pointer overflow-hidden flex-col text-left transition-[background-color,border-color,box-shadow] duration-200 disabled:cursor-auto',
        CARD,
        look.card,
        size !== 'lg' && className,
      )}
      {...props}
    >
      <span className={cn('relative block w-full shrink-0 bg-cover bg-center', look.image, !banner && "bg-(image:--dc-image-server-card) dc-light:bg-(image:--dc-image-server-card-light)")}>
        {banner && <img className="size-full object-cover" src={banner} alt="" />}
        <span className={cn('absolute left-3 p-1 transition-[background-color] duration-200', size === 'md' ? 'rounded-full' : 'rounded-[16px]', look.mask, look.icon)}>
          {initials !== undefined ? (
            <span className="flex size-10 items-center justify-center overflow-hidden rounded-[12px] bg-dc-brand-500 leading-[18px] font-normal text-white" style={{ fontSize: INITIAL_SIZES[initials.length] ?? 8 }}>
              <span>{initials}</span>
            </span>
          ) : size === 'lg' ? (
            <span className="block size-12 overflow-hidden rounded-[12px]">
              {/* Discord leaves the browser's empty image border here. Keep it without requesting an image. */}
              {iconUrl ? <img className="size-full" src={iconUrl} alt="" /> : <span className="block size-full border border-[#c0c0c0]" />}
            </span>
          ) : <ServerIcon name={name} src={iconUrl} size={size === 'sm' ? 40 : 50} />}
        </span>
      </span>
      <span className={cn('flex w-full min-w-0 flex-1 flex-col', look.details)}>
        <span className={cn('flex w-full items-center gap-1 text-[16px]/[20px]', small ? 'font-normal text-dc-text' : 'font-semibold text-dc-text-strong')}>
          {badge && <ServerBadge type={badge} className="-ms-0.5" />}
          <span className="truncate">{name}</span>
        </span>
        {description && <span className={cn('text-[14px]/[18px]', look.description)}>{description}</span>}
        <span className="flex flex-1 items-end gap-x-4 text-[12px]/[16px]">
          {onlineCount !== undefined && <ServerCardCount wrap={small} dot="bg-dc-green-360" label={`${onlineCount.toLocaleString('en-US')} Online`} />}
          {memberCount !== undefined && <ServerCardCount wrap={small} dot={small ? 'bg-dc-text-muted' : size === 'md' ? undefined : 'bg-dc-primary-300'} label={`${memberCount.toLocaleString('en-US')} ${memberCount === 1 ? 'Member' : 'Members'}`} />}
        </span>
      </span>
      {size !== 'lg' && dots}
    </button>
  );
  if (size !== 'lg') return card;
  return (
    <div className={cn('group/preview relative w-full min-w-0', className)} data-discord-hovered={hovered || undefined}>
      {card}
      {dots}
      {!disabled && !loading && (
        <button
          type="button"
          aria-label="Server Profile"
          className="dc-focus-ring absolute top-[9px] right-[9px] grid size-8 cursor-pointer place-items-center rounded-[4px] bg-dc-background-scrim text-dc-interactive-text opacity-0 transition-opacity duration-100 ease-in-out group-focus-within/preview:opacity-100 group-dc-hover/preview:opacity-100 hover:text-dc-interactive-text-active dc-light:bg-dc-background-base-lower"
          onClick={(event) => { event.stopPropagation(); onPreview?.(); }}
        >
          <Icon name="maximize" size={16} />
        </button>
      )}
    </div>
  );
}

function ServerCardCount({ dot, label, wrap }: { dot?: string; label: string; wrap: boolean }) {
  return (
    <span className={cn('flex items-center gap-1', !wrap && 'min-w-0')}>
      {dot ? <span className={cn('size-2 shrink-0 rounded-full', dot)} /> : <Icon name="user" size={16} className="shrink-0" />}
      <span className={wrap ? undefined : 'truncate'}>{label}</span>
    </span>
  );
}

export function ServerCardSkeleton({ className, ...props }: Omit<ComponentProps<typeof Skeleton>, 'type'>) {
  return <Skeleton className={cn('h-[322px] w-full', CARD, PLACEHOLDER, className)} {...props} />;
}

export interface ServerCardJoinHubProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Offers another hub, for someone who is already in one. */
  joined?: boolean;
  /** Called by the button at the bottom. */
  onJoin?: () => void;
}

export function ServerCardJoinHub({ joined, onJoin, className, ...props }: ServerCardJoinHubProps) {
  return (
    <div className={cn(CARD, 'flex h-80 flex-col bg-dc-card-background p-4', className)} {...props}>
      <span className="mb-4 grid size-12 place-items-center rounded-full bg-dc-green-360 text-white"><Icon name="hub" /></span>
      <p className="mb-4 text-[20px]/[24px] font-semibold text-dc-text-strong">
        {joined ? 'Attend multiple schools?' : 'Find study groups, clubs, and friends in the Student Hub for your school!'}
      </p>
      <p className="text-[14px]/[18px]">
        {joined ? 'Join the Student Hub for any school you’re attending.' : 'Meet classmates from your school, discover communities, and share your servers, all in one place.'}
      </p>
      <Button className="mt-auto" variant={joined ? 'secondary' : 'success'} fullWidth onClick={onJoin}>{joined ? 'Join Another Hub' : 'Join Hub'}</Button>
    </div>
  );
}
