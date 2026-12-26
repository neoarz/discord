import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '#utils';
import type { User } from '#components/avatar';
import { Button } from '#components/button';
import { Emoji } from '#components/emoji';
import { Icon, type IconName } from '#components/icon';
import { RolePill, type RolePillProps } from '#components/role-pill';
import { ServerIcon } from '#components/server-icon';
import { Markdown } from '#components/markdown';
import { ServerTag, type ServerTagDetails } from '#components/server-tag';
import { TextButton } from '#components/text-button';
import { Tooltip } from '#components/tooltip';
import { InviteBox, InviteText } from './invite-box';
import { InviteGames, InviteServerBadge, type InviteGame, type InviteServer } from './invite-server';

export { InviteChannel, InviteStream, type InviteChannelProps, type InviteStreamProps } from './invite-channel';
export { InviteExpired, InviteResolving, type InviteExpiredProps } from './invite-expired';
export type { InviteGame, InviteServer } from './invite-server';
export { InviteTemplate, type InviteTemplateProps } from './invite-template';

export interface InviteProps extends InviteServer {
  /** The name of the server. */
  serverName: string;
  /** The URL of its picture. Without it, the initials are drawn. */
  iconUrl?: string;
  /** The tag of the server, after its name. */
  tag?: ServerTagDetails;
  /** The URL of a picture over the top of the card. */
  banner?: string;
  /** The color of the top when there is no `banner`, as any CSS color. */
  accentColor?: string;
  /** How many members are online. */
  onlineCount: number;
  /** How many members it has. */
  memberCount: number;
  /** When the server was made, such as `Dec 2024`. It is written after Est. */
  established: string;
  /** A few lines about the server, as plain text. */
  description?: string;
  /** The games people play there, the most played one first. Five are drawn, the rest are behind a number. */
  games?: readonly InviteGame[];
  /** Short words about the server, on up to two lines. The rest are behind a number. */
  traits?: readonly InviteTrait[];
  /** The roles you get when you accept the invite. */
  roles?: readonly InviteRole[];
  /** You are a member already. The button then goes to the server. */
  joined?: boolean;
  /** You are a member, but do not have all of its `roles`. The button then says Accept. It needs `joined` and `roles`. */
  missingRoles?: boolean;
  /** New members apply first. The button then says Apply to Join. */
  application?: boolean;
  /** You applied already. The button then says View Application Status. */
  applied?: boolean;
  /** Shows moving dots in the button, while you join. */
  loading?: boolean;
  /** Starts with all of a long card shown. */
  defaultExpanded?: boolean;
  /** Called by the button at the bottom, whatever it says. */
  onAction?: () => void;
  /** Classes for the card. */
  className?: string;
}

export interface InviteRole {
  /** The name of the role. */
  readonly name: string;
  /** The color of its dot, or the two or three colors of a gradient. Without it, the dot is gray. */
  readonly color?: RolePillProps['color'];
}

export interface InviteTrait {
  /** The word or two in the pill. */
  readonly label: string;
  /** An emoji before the label, or the URL of a custom one. */
  readonly emoji?: string;
}

const COLLAPSED_HEIGHT = 292;
const EXPANDED_EXTRA = 84;

export function Invite({ serverName, iconUrl, badge, boosts, tag, banner, accentColor, onlineCount, memberCount, established, description, games = [], traits = [], roles = [], joined, missingRoles, application, applied, loading, defaultExpanded = false, onAction, className }: InviteProps) {
  const detailsRef = useRef<HTMLDivElement>(null);
  const [detailsHeight, setDetailsHeight] = useState(0);
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  useLayoutEffect(() => {
    const details = detailsRef.current;
    if (!details) return;
    const observer = new ResizeObserver(() => setDetailsHeight(details.clientHeight));
    observer.observe(details);
    return () => observer.disconnect();
  }, []);
  const isLong = detailsHeight > COLLAPSED_HEIGHT;
  const isCollapsed = isLong && !isExpanded;

  const details = (
    <>
      <div className="h-[72px] bg-dc-guild-profile-banner-background bg-cover bg-center" style={bannerStyle(banner, accentColor)} />
      <span className="relative -mt-[34px] ml-4 flex size-[70px] items-center justify-center rounded-[21px] bg-dc-background-surface-highest">
        <ServerIcon name={serverName} src={iconUrl} size={64} className="rounded-[19px]" />
      </span>
      <div className="my-2 px-4 text-dc-text-subtle">
        <div className="flex items-center gap-1">
          <strong className="truncate text-[16px]/[20px] font-semibold text-dc-text-strong">{serverName}</strong>
          <InviteServerBadge badge={badge} boosts={boosts} />
          {tag && <ServerTag {...tag} />}
        </div>
        <InviteCounts onlineCount={onlineCount} memberCount={memberCount} />
        <span className="block">Est. {established}</span>
      </div>
      {description || games.length > 0 || traits.length > 0 ? (
        <div className="mb-4 flex flex-col gap-4 px-4 wrap-anywhere">
          {description && <p className="text-dc-text-subtle">{description}</p>}
          <InviteGames games={games} />
          {traits.length > 0 && <InviteTraits traits={traits} />}
        </div>
      ) : <div className="h-2" />}
      {roles.length > 0 && (
        <div className="mb-4 px-4">
          <span className="mb-1 block font-semibold">Roles Granted</span>
          <div className="flex flex-wrap gap-1">
            {roles.map(({ name, color }) => <RolePill key={name} color={color} className="h-6 border-0 bg-dc-background-base-lowest p-1 font-semibold text-dc-interactive-text-active [&>:first-child]:mr-2 [&_.truncate]:mr-0.5 [&_.truncate]:max-w-[200px]">{name}</RolePill>)}
          </div>
        </div>
      )}
    </>
  );
  return (
    <section
      aria-label={serverName}
      className={cn(
        'relative box-content w-[300px] overflow-hidden rounded-[16px] border border-dc-border-subtle bg-dc-background-surface-high text-[14px]/[18px]',
        isLong && 'motion-safe:transition-[height] motion-safe:duration-200 motion-safe:ease-[ease]',
        isCollapsed && 'cursor-pointer',
        className,
      )}
      style={{ height: isLong ? (isExpanded ? detailsHeight + EXPANDED_EXTRA : COLLAPSED_HEIGHT) : undefined }}
      onClick={() => isCollapsed && setIsExpanded(true)}
    >
      {/* Without margins of its own, or its height would miss them. */}
      <div ref={detailsRef} className="flow-root">{details}</div>
      {isLong && isExpanded && <div className="mx-4"><TextButton variant="secondary" size="xs" onClick={(event) => { event.stopPropagation(); setIsExpanded(false); }}>Hide Details</TextButton></div>}
      <div className={cn(isLong && 'absolute inset-x-0 bottom-0 z-1')}>
        {isCollapsed && <div className="h-12 bg-linear-to-b from-transparent to-dc-background-surface-high" />}
        <div className={cn('bg-dc-background-surface-high px-4 pb-4', isCollapsed && 'pt-2')} onClick={(event) => event.stopPropagation()}>
          <Button variant="success" size="sm" fullWidth loading={loading} onClick={onAction}>{serverButton({ joined, missingRoles, roles, applied, application })}</Button>
        </div>
      </div>
    </section>
  );
}

function serverButton({ joined, missingRoles, roles = [], applied, application }: Pick<InviteProps, 'joined' | 'missingRoles' | 'roles' | 'applied' | 'application'>): string {
  if (joined) return missingRoles && roles.length > 0 ? 'Accept' : 'Go to Server';
  if (applied) return 'View Application Status';
  return application ? 'Apply to Join' : 'Join';
}

function InviteTraits({ traits }: { traits: readonly InviteTrait[] }) {
  const measurements = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(traits.length);

  useLayoutEffect(() => {
    const row = measurements.current;
    if (!row) return;
    const measure = () => {
      const width = row.getBoundingClientRect().width;
      const sizes = Array.from(row.children, (item) => item.getBoundingClientRect().width);
      const more = sizes.pop() ?? 0;
      let used = 0;
      let secondLine = false;
      let count = 1;
      for (const [index, size] of sizes.entries()) {
        if (size > width) continue;
        const reserve = secondLine && index < sizes.length - 1 ? more + 4 : 0;
        if (Math.round(used + size + reserve) >= Math.round(width)) {
          if (secondLine) break;
          secondLine = true;
          used = 0;
        }
        count = index + 1;
        used += size + 4;
      }
      setVisible(count);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    for (const item of row.children) observer.observe(item);
    return () => observer.disconnect();
  }, [traits]);

  const items = traits.map(({ label, emoji }, index) => (
    <span key={index} className="flex max-w-[268px] shrink-0 items-center gap-1 rounded-[16px] border border-dc-border-subtle px-2 py-1 text-dc-text transition-colors duration-200 hover:border-dc-border-strong">
      {emoji && <Emoji value={emoji} className="size-4 shrink-0" />}
      <span className="truncate">{label}</span>
    </span>
  ));
  const more = (count: number) => <span className="block shrink-0 rounded-[16px] border border-dc-border-subtle px-2 py-1 whitespace-nowrap">+ {count} more</span>;
  return (
    <div className="relative flex flex-wrap gap-1">
      {/* Discord measures a wider count so the overflow pill always fits. */}
      <div ref={measurements} aria-hidden className="invisible absolute inset-0 flex items-start overflow-clip">{items}{more(Number('1' + traits.length))}</div>
      {items.slice(0, visible)}
      {visible < items.length && <Tooltip label={<span className="flex flex-wrap gap-1">{items.slice(visible)}</span>}>{more(items.length - visible)}</Tooltip>}
    </div>
  );
}

function bannerStyle(banner: string | undefined, color: string | undefined) {
  if (banner) return { backgroundImage: `url(${banner})` };
  return color ? { background: `radial-gradient(105.43% 127.05% at 50.1% 127.05%, color-mix(in oklab, ${color}, white 35%) 20.65%, ${color} 85.16%)` } : undefined;
}

export interface InviteCountsProps {
  /** The number after the green dot. */
  onlineCount: number;
  /** The number after the gray dot. */
  memberCount: number;
  /** Classes for the row. */
  className?: string;
}

export function InviteCounts({ onlineCount, memberCount, className }: InviteCountsProps) {
  return (
    <span className={cn('flex flex-wrap gap-x-2', className)}>
      <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-dc-text-status-online" />{onlineCount.toLocaleString('en-US')} Online</span>
      <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-dc-text-status-offline" />{countOf(memberCount, 'Member')}</span>
    </span>
  );
}

const countOf = (count: number, noun: string) => `${count.toLocaleString('en-US')} ${noun}${count === 1 ? '' : 's'}`;

export interface InviteGroupProps {
  /** The name of the group. If it has none, write the names of its people. */
  name: string;
  /** The URL of its picture. Without it, there is none. */
  iconUrl?: string;
  /** Everyone in the group. Their number is written under the name. Three are drawn. With more, there are two and a number. */
  users: readonly User[];
  /** You are in the group already. It turns the button off. */
  joined?: boolean;
  /** You sent the invite. It changes the line at the top. */
  own?: boolean;
  /** Called by the Join Group DM button. */
  onJoin?: () => void;
  /** Shows moving dots in the button, while you join. */
  loading?: boolean;
  /** Called by the number of members under the name. Discord then lists them. */
  onViewAll?: () => void;
  /** Classes for the card. */
  className?: string;
}

const MOST_AVATARS = 3;

export function InviteGroup({ name, iconUrl, users, joined, own, loading, onJoin, onViewAll, className }: InviteGroupProps) {
  const shown = users.length > MOST_AVATARS ? users.slice(0, MOST_AVATARS - 1) : users;
  return (
    <InviteBox title={own ? 'You sent an invite to' : "You've been invited to"} className={className}>
      <div className="flex w-full items-center gap-3">
        {iconUrl && <img className="size-12 shrink-0 rounded-full object-cover" src={iconUrl} alt="" />}
        <div className="min-w-0">
          <strong className="mb-1 block truncate text-[16px]/[20px] font-medium text-dc-text-strong">{name}</strong>
          <button type="button" className="dc-focus-ring block cursor-pointer rounded-[4px] text-[14px]/[16px] font-medium text-dc-text-muted hover:underline" onClick={onViewAll}>{countOf(users.length, 'Member')}</button>
        </div>
        <span className="ml-auto flex shrink-0 items-center">
          {shown.map((user) => (
            <span key={user.name} className="-mr-2 last:mr-0 not-last:mask-[radial-gradient(circle_at_40px_16px,transparent_18px,#000_18.5px)]">
              <Tooltip label={user.name}><img className="block size-8 rounded-full object-cover" src={user.avatar} alt={user.name} /></Tooltip>
            </span>
          ))}
          {users.length > shown.length && <span className="flex h-8 min-w-8 items-center justify-center rounded-full bg-dc-background-base-lowest px-2.5 text-[14px]/[18px] font-medium text-dc-interactive-text">+{users.length - shown.length}</span>}
        </span>
      </div>
      <Button variant={joined ? 'secondary' : 'success'} disabled={joined} loading={loading} size="md" fullWidth onClick={onJoin}>{joined ? 'Joined' : 'Join Group DM'}</Button>
    </InviteBox>
  );
}

export interface InviteFriendProps {
  /** The person who sent the link. */
  user: User;
  /** The username under the name, such as `neo`. */
  username: string;
  /** You are friends already. The button then says Send a Message. */
  added?: boolean;
  /** You sent the link. It changes the line at the top and turns the button off. */
  own?: boolean;
  /** Called by the button, which says Add Friend or Send a Message. */
  onAction?: () => void;
  /** Classes for the card. */
  className?: string;
}

export function InviteFriend({ user, username, added, own, onAction, className }: InviteFriendProps) {
  return (
    <InviteBox title={own ? 'You sent a friend link' : "You've got a friend link"} strong className={className}>
      <div className="flex max-w-full flex-1 items-center gap-4">
        <img className="size-14 shrink-0 rounded-full object-cover" src={user.avatar} alt="" />
        <InviteText title={user.name}>{username}</InviteText>
      </div>
      <Button variant={added || own ? 'secondary' : 'success'} disabled={own} size="md" onClick={onAction}>{added ? 'Send a Message' : 'Add Friend'}</Button>
    </InviteBox>
  );
}

const EVENT_STATES = {
  scheduled: { icon: 'calendar', iconClass: 'text-dc-text-brand', textClass: 'text-dc-text' },
  soon: { icon: 'calendar', iconClass: 'text-dc-text-brand', textClass: 'text-dc-text-brand' },
  live: { icon: 'calendar', iconClass: 'text-dc-text-feedback-positive', textClass: 'text-dc-text-feedback-positive' },
  over: { icon: 'clock', iconClass: 'text-dc-text-brand', textClass: 'text-dc-text' },
  canceled: { icon: 'calendar', iconClass: 'text-dc-text-feedback-critical', textClass: 'text-dc-text' },
} as const satisfies Record<string, { icon: IconName; iconClass: string; textClass: string }>;

export interface InviteEventProps {
  /** The name of the event. */
  title: string;
  /** Text about the event, in Discord Markdown. It is cut off after four lines. */
  description?: string;
  /** When it is, as you want it written: `Sat Dec 26th · 8:00 PM`, `Starting in 10m` or `Live Now`. */
  time: string;
  /** The color of the time and the icon before it. For members it also picks the button. */
  state?: keyof typeof EVENT_STATES;
  /** The URL of a wide picture over the top. */
  image?: string;
  /** The person who made the event, as a small picture beside the time. */
  user?: User;
  /** How many people are interested. */
  interestedCount: number;
  /** The name of the server. */
  serverName: string;
  /** The URL of the picture of the server. Without it, the initials are drawn. */
  serverIcon?: string;
  /** The name of the channel, or an address. */
  location: string;
  /** The icon before `location`. A live event at an `external` place has a button for its details in place of Join. */
  locationType?: 'voice' | 'stage' | 'external';
  /** You are a member of the server. Without it, the button always says Join. */
  joined?: boolean;
  /** Draws the Interested button in green with a check. It needs `joined`. */
  interested?: boolean;
  /** Called by the button. For Interested, change `interested` then. */
  onAction?: () => void;
  /** Classes for the card. */
  className?: string;
}

const LOCATION_ICONS = { voice: 'voice-normal', stage: 'stage', external: 'location' } as const satisfies Record<string, IconName>;

export function InviteEvent({ title, description, time, state = 'scheduled', image, user, interestedCount, serverName, serverIcon, location, locationType = 'voice', joined, interested, onAction, className }: InviteEventProps) {
  const { icon, iconClass, textClass } = EVENT_STATES[state];
  return (
    <InviteBox strong className={cn(joined && 'cursor-pointer dc-hover:bg-dc-background-mod-normal', className)}>
      <div className="w-full min-w-0">
        {image && <div className="-mx-[17px] -mt-[17px] mb-4 h-[164px] rounded-t-[8px] bg-cover bg-center" style={{ backgroundImage: `url(${image})` }} />}
        <div className="mb-3 flex flex-wrap items-center gap-1">
          <Icon name={icon} size={20} className={iconClass} />
          <span className={cn('ml-1 text-[14px]/[18px] font-semibold', textClass)}>{time}</span>
          {user && <Tooltip label={`Created by ${user.name}`}><img className="mr-2 ml-auto size-5 rounded-full object-cover" src={user.avatar} alt={user.name} /></Tooltip>}
          <Tooltip label={interestedCount === 1 ? '1 person is interested' : `${interestedCount} people are interested`}>
            <span className={cn('flex h-5 items-center rounded-[12px] bg-dc-background-base-lowest px-2 text-[14px]/[18px] text-dc-text', !user && 'ml-auto')}>
              <Icon name="group" size={12} className="mr-1" />{interestedCount}
            </span>
          </Tooltip>
        </div>
        <strong className={cn('block truncate text-[20px]/[24px] font-medium text-dc-text-strong select-text', joined && 'hover:underline')}>{title}</strong>
        {description && <Markdown type="event" className="mt-2 line-clamp-4 max-h-[72px] text-[14px]/[18px] text-dc-text">{description}</Markdown>}
        <div className="mt-3 flex flex-wrap items-center gap-4 overflow-hidden">
          <div className="flex max-w-full min-w-0 flex-[1000_0_auto] items-center gap-4">
            <ServerIcon name={serverName} src={serverIcon} size={50} className="shrink rounded-[15px]" />
            <div className="min-w-0">
              <strong className={cn('block truncate text-[14px]/[18px] font-medium text-dc-text-strong', joined && 'hover:underline')}>{serverName}</strong>
              <span className="mt-1 flex items-center gap-1 text-[12px]/[16px] text-dc-text"><Icon name={LOCATION_ICONS[locationType]} size={16} className="shrink-0" /><span className={cn('truncate', joined && 'hover:underline')}>{location}</span></span>
            </div>
          </div>
          {eventButton({ state, joined, interested, external: locationType === 'external', onAction })}
        </div>
      </div>
    </InviteBox>
  );
}

function eventButton({ state, joined, interested, external, onAction }: { state: keyof typeof EVENT_STATES; joined: boolean | undefined; interested: boolean | undefined; external: boolean; onAction: (() => void) | undefined }): ReactNode {
  if (!joined) return <Button variant="success" size="md" onClick={onAction}>Join</Button>;
  if (state === 'live') return external ? <Button variant="secondary" size="md" onClick={onAction}>View Details</Button> : <Button variant="success" size="md" onClick={onAction}>Join</Button>;
  if (state === 'over' || state === 'canceled') return <Button variant="secondary" size="md" disabled>Event is over</Button>;
  return <Button variant={interested ? 'success' : 'secondary'} size="md" icon={interested ? 'checkmark-large' : 'bell'} onClick={onAction}>Interested</Button>;
}
