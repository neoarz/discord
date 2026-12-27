import { useId, useLayoutEffect, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode } from 'react';
import { cn, moveFocus } from '#utils';
import type { User } from '#components/avatar';
import { AvatarPile } from '#components/avatar-pile';
import { Icon, type IconName } from '#components/icon';
import { NumberBadge } from '#components/number-badge';
import { ServerIcon } from '#components/server-icon';
import { Tooltip } from '#components/tooltip';

const TREE_ITEM = '[role="treeitem"]:not([inert] *)';
const EDGE_CLASS = 'dc-focus-ring absolute inset-x-2 z-10 h-6 cursor-pointer rounded-[12px] border border-dc-border-subtle bg-dc-background-feedback-notification text-[12px]/[16px] font-semibold text-dc-text-overlay-light uppercase shadow-dc-medium active:translate-y-px active:bg-dc-red-430';

export function ServerList({ className, children, onKeyDown, ...props }: ComponentProps<'nav'>) {
  const scroller = useRef<HTMLDivElement>(null);
  const [above, setAbove] = useState<HTMLElement>();
  const [below, setBelow] = useState<HTMLElement>();

  useLayoutEffect(() => {
    const rail = scroller.current!;
    function update() {
      const items = [...rail.querySelectorAll<HTMLElement>(TREE_ITEM)];
      const active = items.find((item) => item === document.activeElement) ?? items.find((item) => item.ariaSelected === 'true') ?? items[0];
      const { top, bottom } = rail.getBoundingClientRect();
      let previous, next;
      for (const item of items) {
        item.tabIndex = item === active ? 0 : -1;
        if (!item.hasAttribute('data-mention')) continue;
        const bounds = item.getBoundingClientRect();
        if (bounds.bottom <= top) previous = item;
        if (bounds.top >= bottom) next ??= item;
      }
      setAbove(previous);
      setBelow(next);
    }
    const observer = new ResizeObserver(update);
    observer.observe(rail);
    observer.observe(rail.firstElementChild!);
    const changes = new MutationObserver(update);
    changes.observe(rail, { subtree: true, childList: true, attributeFilter: ['inert', 'data-mention', 'aria-selected'] });
    rail.addEventListener('scroll', update);
    rail.addEventListener('focusin', update);
    update();
    return () => {
      observer.disconnect();
      changes.disconnect();
      rail.removeEventListener('scroll', update);
      rail.removeEventListener('focusin', update);
    };
  }, []);

  function jump(item: HTMLElement) {
    item.scrollIntoView({ block: 'center' });
    item.focus({ preventScroll: true });
  }

  return (
    <nav aria-label="Servers sidebar" className={cn('relative flex w-[72px] shrink-0 flex-col bg-dc-background-base-lowest font-dc', className)} onKeyDown={(event) => {
      onKeyDown?.(event);
      if (event.defaultPrevented || !(event.target instanceof HTMLElement)) return;
      const item = event.target;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        const right = event.key === 'ArrowRight';
        if (item.ariaExpanded === String(!right)) item.click();
        else if (!right) {
          const owner = item.closest('[role="group"]')?.getAttribute('aria-labelledby');
          if (owner) document.getElementById(owner)?.focus();
        } else if (item.ariaExpanded === 'true') {
          document.getElementById(item.getAttribute('aria-controls')!)?.querySelector<HTMLElement>(TREE_ITEM)?.focus();
        }
        event.preventDefault();
      } else moveFocus(event, TREE_ITEM);
    }} {...props}>
      {above && <button type="button" className={cn(EDGE_CLASS, 'top-2')} onClick={() => jump(above)}>new</button>}
      <div ref={scroller} className="min-h-0 overflow-y-auto mask-[linear-gradient(#000_calc(100%-16px),transparent)] [scrollbar-width:none]">
        <div role="tree" aria-label="Servers sidebar" aria-multiselectable={false} className="flex flex-col items-center gap-2 pt-1 pb-6">{children}</div>
      </div>
      {below && <button type="button" className={cn(EDGE_CLASS, 'bottom-6')} onClick={() => jump(below)}>new</button>}
    </nav>
  );
}

const TOOLTIP_CLASS = 'translate-x-px text-start wrap-break-word text-[16px]/[20px] font-semibold';

interface RowProps {
  showPill?: boolean;
  selected?: boolean;
  unread?: boolean;
  hovered?: boolean;
  children: ReactNode;
}

function Row({ showPill = true, selected, unread, hovered, children }: RowProps) {
  return (
    <div className="group/server relative flex w-full justify-center" data-discord-hovered={hovered || undefined}>
      {showPill && <span className={cn('absolute top-1/2 left-0 w-1 -translate-y-1/2 rounded-r-[4px] bg-dc-text-strong transition-[height] duration-200 ease-out', selected ? 'h-10' : ['h-0', unread && 'h-2', 'group-dc-hover/server:h-5'])} />}
      {children}
    </div>
  );
}

const MEDIA_ICONS = {
  voice: 'voice-normal',
  video: 'video',
  screen: 'screen',
  stage: 'stage',
  event: 'calendar',
  activity: 'apps',
} as const satisfies Record<string, IconName>;

export type ServerListMedia = keyof typeof MEDIA_ICONS;

const MEDIA_LABELS = {
  voice: 'Voice call active',
  video: 'Video call active',
  screen: 'Screenshare active',
  stage: 'Live stage active',
  event: 'Scheduled event',
  activity: 'Activity live',
} as const;

function itemName(name: string, { mentionCount = 0, media }: BadgesProps, unread?: boolean) {
  const prefix = mentionCount ? `${mentionCount} ${mentionCount === 1 ? 'mention' : 'mentions'}, ` : unread ? 'Unread messages, ' : '';
  return prefix + name + (media ? `, ${MEDIA_LABELS[media]}` : '');
}

function directMessageName(name: string, { mentionCount = 0, media }: BadgesProps) {
  const count = mentionCount ? `, ${mentionCount} unread ${mentionCount === 1 ? 'message' : 'messages'}` : '';
  return name + count + (media ? ', Ongoing Call' : '');
}

interface BadgesProps {
  /** The red number in the corner. It does not draw the pill of `unread`. */
  mentionCount?: number;
  /** A small sign in the top corner that says what is going on in the voice channels. */
  media?: ServerListMedia;
  /** Turns the sign of `media` green, for the voice channel you are in. */
  connected?: boolean;
  /** Draws `mentionCount` in gray, for mentions that do not matter much. */
  quiet?: boolean;
}

interface CornersProps extends BadgesProps {
  /** In place of the sign of `media`. */
  upper?: ReactNode;
  /** The sign in the lower corner while there is no number. */
  lower?: ReactNode;
  size?: number;
  children: ReactNode;
}

const SIGN_CLASS = 'flex size-4 items-center justify-center rounded-full p-0.5 text-white';

function Badges({ mentionCount = 0, media, connected, quiet, upper, lower, children, size = 40 }: CornersProps) {
  const id = useId();
  const top = upper ?? (media && <span className={cn(SIGN_CLASS, connected ? 'bg-dc-status-positive' : 'bg-dc-icon-overlay-dark')}><Icon name={MEDIA_ICONS[media]} size={12} /></span>);
  const bottom = mentionCount > 0 ? <NumberBadge count={mentionCount} className={cn(quiet && 'bg-dc-background-mod-strong')} /> : lower;
  const hasBadge = top || bottom;
  const width = mentionCount < 10 ? 16 : mentionCount < 100 ? 22 : 30;
  return (
    <>
      {hasBadge && <svg className="absolute size-0" aria-hidden>
        <mask id={id}>
          <rect width={size} height={size} fill="white" />
          {top && <circle cx={size - 8} cy={8} r={10} />}
          {bottom && <rect x={size - width - 2} y={size - 18} width={width + 4} height={20} rx={10} />}
        </mask>
      </svg>}
      <span className="block" style={{ mask: hasBadge ? `url(#${id})` : undefined }}>{children}</span>
      {top && <span className="absolute top-0 right-0">{top}</span>}
      {bottom && <span className="absolute right-0 bottom-0">{bottom}</span>}
    </>
  );
}

const OUTAGE_SIGN = (
  <span className={cn(SIGN_CLASS, 'bg-white text-dc-red-400')}>
    <svg className="size-3 fill-current" viewBox="0 0 12 12" aria-hidden><path d="M7.25 1H4.75V7.25H7.25V1Z" /><path d="M4.75 9.75C4.75 10.4167 5.33333 11 6 11C6.66667 11 7.25 10.4167 7.25 9.75C7.25 9.08333 6.66667 8.5 6 8.5C5.33333 8.5 4.75 9.08333 4.75 9.75Z" /></svg>
  </span>
);

const JOIN_REQUESTS = {
  pending: { icon: 'clock', className: 'bg-dc-icon-overlay-dark', label: 'Membership In Review' },
  rejected: { icon: 'x-small', className: 'bg-dc-red-400', label: 'Membership Rejected' },
  approved: { icon: 'checkmark-large', className: 'bg-dc-green-360', label: 'Membership Approved' },
  incomplete: { icon: 'pencil', className: 'bg-dc-icon-overlay-dark', label: 'Membership Incomplete' },
} as const satisfies Record<string, { icon: IconName; className: string; label: string }>;

/** A row under another row stands 8 pixels lower, a row under a line of text does not. */
const TOOLTIP_ROW = 'flex gap-2 [[data-row]+&]:mt-2';

const ACTIVITIES = ['voice', 'screen', 'activity'] as const;

export interface ServerListItemProps extends BadgesProps {
  /** The tooltip, and the initials when there is no `src`. */
  name: string;
  /** The URL of the server icon, or of the picture of a person. */
  src?: string;
  /** Draws a circle, for a direct message. */
  round?: boolean;
  /** Goes before the name in the tooltip, such as a ServerBadge. */
  badge?: ReactNode;
  /** Stage speakers and audience size, shown above the other activities. */
  stage?: {
    /** People with the mic. */
    speakers: readonly User[];
    /** People listening to the Stage. */
    listeners: number;
  };
  /** People in voice, sharing their screen or playing, as rows of pictures in the tooltip. */
  activities?: Partial<Record<(typeof ACTIVITIES)[number], readonly User[]>>;
  /** Marks a server that is down, in the top corner. It goes before `media`. */
  unavailable?: boolean;
  /** Where your request to join the server stands: a sign in the lower corner, and a line in the tooltip. A `mentionCount` hides the sign. */
  joinRequest?: keyof typeof JOIN_REQUESTS;
  /** Draws a pause sign in the lower corner and says it in the tooltip. A `mentionCount` hides the sign. */
  invitesPaused?: boolean;
  /** A small gray line at the end of the tooltip, such as "Muted". */
  note?: string;
  /** Draws the tall pill at the edge, for the open server. Initials get a blue background. */
  selected?: boolean;
  /** Draws the short pill at the edge. */
  unread?: boolean;
  /** Draw the hover state, for screenshots. */
  hovered?: boolean;
  /** Called by a click on the icon. */
  onClick?: () => void;
}

export function ServerListItem({ name, src, round, badge, stage, activities, unavailable, joinRequest, invitesPaused, note, selected, unread, hovered, onClick, ...badges }: ServerListItemProps) {
  const request = !round && joinRequest ? JOIN_REQUESTS[joinRequest] : undefined;
  const label = (
    <>
      <span data-row className={cn(TOOLTIP_ROW, 'items-start')}>
        {!round && badge && <span className="grid size-5 shrink-0 place-items-center [--dc-server-badge-size:20px] [--dc-server-badge-sign:15px]">{badge}</span>}
        <span className="line-clamp-2 min-w-0">{name}</span>
      </span>
      {!round && invitesPaused && <span className="mt-0.5 block text-[14px]/[18px] font-medium">Invites paused for this server</span>}
      {request && <span className="mt-2 mb-1 block text-[12px]/[16px] font-normal">{request.label}</span>}
      {!request && stage && stage.speakers.length > 0 && (
        <span data-row className={cn(TOOLTIP_ROW, 'items-center')}>
          <Icon name="stage" size={20} className="text-dc-interactive-text" />
          <AvatarPile users={stage.speakers} max={3} />
          <span className="flex h-6 items-center gap-1 rounded-[12px] bg-dc-background-base-lowest px-2 text-[12px]/[16px] font-normal text-dc-text"><Icon name="headphones" size={16} />{stage.listeners}</span>
        </span>
      )}
      {!request && activities && ACTIVITIES.map((key) => {
        const users = activities[key];
        return users?.length ? (
          <span key={key} data-row className={cn(TOOLTIP_ROW, 'items-center')}>
            <Icon name={key === 'screen' ? 'screen-arrow' : MEDIA_ICONS[key]} size={20} className="text-dc-interactive-text" />
            <AvatarPile users={users} max={6} />
          </span>
        ) : null;
      })}
      {note && !request && <span className={cn('block text-[12px]/[16px] font-medium text-dc-text-muted', (activities?.voice?.length || activities?.screen?.length) && 'mt-2')}>{note}</span>}
    </>
  );
  const lower = invitesPaused ? <span className="flex size-4 items-center justify-center rounded-full bg-dc-background-mod-strong text-dc-interactive-text-active"><Icon name="pause" size={10} /></span> : request && <span className={cn(SIGN_CLASS, request.className)}><Icon name={request.icon} size={12} /></span>;
  return (
    <Row selected={selected} unread={unread} hovered={hovered}>
      <Tooltip label={label} side="right" className={TOOLTIP_CLASS}>
        <button type="button" role="treeitem" aria-selected={!!selected} data-mention={badges.mentionCount && !badges.quiet || undefined} aria-label={round ? directMessageName(name, badges) : itemName(name, badges, unread)} className={cn('relative dc-focus-ring cursor-pointer focus-visible:outline-dc-blue-345 active:translate-y-px', round ? 'rounded-full' : 'rounded-[12px]')} onClick={onClick}>
          <Badges upper={unavailable ? OUTAGE_SIGN : undefined} lower={lower} {...badges}>
            <ServerIcon name={name} src={src} style={round ? { clipPath: 'none' } : undefined} className={cn(round && 'rounded-full', 'leading-[1.2] transition-colors duration-150 ease-out group-dc-hover/server:bg-dc-background-brand group-dc-hover/server:text-white', selected && 'bg-dc-background-brand text-white')} />
          </Badges>
        </button>
      </Tooltip>
    </Row>
  );
}

const CORNERS_CLASS = 'rounded-[12px] [corner-shape:squircle] supports-[corner-shape:squircle]:rounded-[16px]';

export interface ServerListButtonProps extends BadgesProps {
  /** Such as `clyde` for Direct Messages, `circle-plus` for Add a Server or `compass` for Discover. */
  icon: IconName;
  /** The tooltip and accessible name. */
  label: string;
  /** Draws the tall pill and a blue background. `circle-plus` has no pill. */
  selected?: boolean;
  /** Draw the hover state, for screenshots. */
  hovered?: boolean;
  /** Called by a click on the tile. */
  onClick?: () => void;
}

export function ServerListButton({ icon, label, selected, hovered, onClick, ...badges }: ServerListButtonProps) {
  return (
    <Row showPill={icon !== 'circle-plus'} selected={selected} hovered={hovered}>
      <Tooltip label={label} side="right" className={TOOLTIP_CLASS}>
        <button
          type="button"
          role="treeitem"
          aria-selected={!!selected}
          data-mention={badges.mentionCount && !badges.quiet || undefined}
          aria-label={itemName(label, badges)}
          className={cn('relative dc-focus-ring cursor-pointer focus-visible:outline-dc-blue-345 active:translate-y-px', CORNERS_CLASS)}
          onClick={onClick}
        >
          <Badges {...badges}>
            <span className={cn('flex size-10 items-center justify-center bg-dc-background-mod-subtle text-dc-text transition-colors duration-150 ease-out group-dc-hover/server:bg-dc-background-brand group-dc-hover/server:text-white', CORNERS_CLASS, selected && 'bg-dc-background-brand text-white')}>
              <Icon name={icon} size={icon === 'clyde' ? 24 : 20} />
            </span>
          </Badges>
        </button>
      </Tooltip>
    </Row>
  );
}

export interface ServerListServer {
  /** The name of the server. Its initials are drawn when there is no `src`. */
  readonly name: string;
  /** The URL of the server icon. */
  readonly src?: string;
}

export interface ServerListFolderProps extends BadgesProps {
  /** The tooltip. Without it, the tooltip lists the names of the servers. */
  name?: string;
  /** Any CSS color for the background and the folder icon. */
  color?: string;
  /** The servers in the folder. The first four are drawn small while it is closed. */
  servers: readonly ServerListServer[];
  /** An icon in a smaller tile in place of the small servers, such as `hourglass` for the servers you asked to join. */
  icon?: IconName;
  /** Starts open. A click opens and closes the folder. */
  defaultOpen?: boolean;
  /** Draws the tall pill while the folder is closed, when one of its servers is open. */
  selected?: boolean;
  /** Draws the short pill while the folder is closed. */
  unread?: boolean;
  /** Draw the hover state, for screenshots. */
  hovered?: boolean;
  /** Called when a click opens or closes the folder. */
  onOpenChange?: (open: boolean) => void;
  /** ServerListItems for the open folder. Without them, `servers` are drawn with only an icon and a name. */
  children?: ReactNode;
}

const PREVIEW_CORNERS = ['rounded-[4px] rounded-tl-[13px]', 'rounded-[4px] rounded-tr-[13px]', 'rounded-[4px] rounded-bl-[13px]', 'rounded-[4px] rounded-br-[13px]'] as const;

function folderLabel(servers: readonly ServerListServer[]) {
  let remaining = 64;
  const names: string[] = [];
  for (const { name } of servers) {
    if (names.length && name.length >= remaining) continue;
    names.push(name);
    remaining -= name.length;
  }
  if (names.length < servers.length) names.push('...');
  return names.join(', ') || 'Server Folder';
}

export function ServerListFolder({ name, color, servers, icon, defaultOpen = false, selected, unread, hovered, onOpenChange, children, ...badges }: ServerListFolderProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const label = name || folderLabel(servers);
  const id = useId();
  const count = isOpen ? 0 : badges.mentionCount ?? 0;
  const accessibleName = `${label}, folder${count ? `, ${count} unread ${count === 1 ? 'mention' : 'mentions'}` : ''}`;

  function toggle() {
    setIsOpen(!isOpen);
    onOpenChange?.(!isOpen);
  }

  const style: CSSProperties = { backgroundColor: color && `color-mix(in srgb, ${color}, transparent ${isOpen ? 85 : 60}%)` };
  return (
    <div className="relative flex w-full flex-col items-center">
      {isOpen && <span className="absolute inset-y-0 left-3 w-12 rounded-[16px] border border-dc-border-muted bg-dc-background-mod-subtle" style={style} />}
      <Row showPill={!isOpen} selected={selected} unread={unread} hovered={hovered}>
        <Tooltip label={label} side="right" className={TOOLTIP_CLASS}>
          <button type="button" id={id} role="treeitem" aria-label={accessibleName} aria-expanded={isOpen} aria-controls={`${id}-items`} aria-selected={!isOpen && !!selected} data-mention={count && !badges.quiet || undefined} className={cn('relative dc-focus-ring focus-visible:outline-dc-blue-345 cursor-pointer', icon ? 'size-10 rounded-[12px]' : 'size-12 rounded-[16px]', icon && isOpen && 'my-1')} onClick={toggle}>
            {icon ? (
              <Badges {...(!isOpen && badges)}>
                <span className="flex size-10 items-center justify-center rounded-[12px] bg-dc-background-mod-subtle text-dc-text transition-colors duration-200 ease-out hover:bg-dc-background-mod-normal"><Icon name={icon} size={18} /></span>
              </Badges>
            ) : (
              <Badges size={48} {...(!isOpen && badges)}>
                <span className="block size-12 overflow-hidden rounded-[16px]">
                  <span className={cn('relative block motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out', !isOpen && '-translate-y-12')}>
                    <span className="grid size-12 place-items-center"><span className="flex size-10 items-center justify-center rounded-[12px] text-dc-background-brand hover:bg-dc-background-mod-subtle" style={{ color }}><Icon name="folder" size={18} /></span></span>
                    <span className="flex size-12 flex-wrap content-start gap-0.5 rounded-[16px] bg-dc-background-mod-subtle p-1" style={style}>
                      {servers.slice(0, PREVIEW_CORNERS.length).map((server, index) => <ServerIcon key={server.name} {...server} size={20} style={{ width: 19, height: 19 }} className={PREVIEW_CORNERS[index]} />)}
                    </span>
                  </span>
                </span>
              </Badges>
            )}
          </button>
        </Tooltip>
      </Row>
      <div id={`${id}-items`} role="group" aria-labelledby={id} aria-hidden={!isOpen} inert={!isOpen} className={cn('grid w-full motion-safe:transition-[grid-template-rows] motion-safe:duration-150 motion-safe:ease-out', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div className="min-h-0 overflow-hidden">
          <div className="flex w-full flex-col items-center gap-2 py-1">{children ?? servers.map((server) => <ServerListItem key={server.name} {...server} />)}</div>
        </div>
      </div>
    </div>
  );
}

export function ServerListSeparator() {
  return <span className="h-px w-8 shrink-0 rounded-[1px] bg-dc-border-subtle" />;
}

export interface ServerListUnavailableProps {
  /** How many servers are down. */
  count: number;
}

export function ServerListUnavailable({ count }: ServerListUnavailableProps) {
  const label = count === 1 ? 'other server is unavailable due to a temporary outage.' : 'other servers are unavailable due to a temporary outage.';
  return (
    <Tooltip label={<><span className="font-bold">{count}</span> {label}</>} side="right" className={TOOLTIP_CLASS}>
      <a role="treeitem" href="https://discordstatus.com" target="_blank" rel="noreferrer" aria-label={`${count} ${count === 1 ? 'server is' : 'servers are'} unavailable due to a temporary outage. Discord's Twitter should have more information.`} className="dc-focus-ring flex size-10 shrink-0 items-center justify-center rounded-[12px] border-2 border-dc-background-feedback-mod-critical bg-dc-background-base-low text-dc-interactive-text-active transition-colors duration-150 ease-out hover:bg-dc-background-feedback-mod-critical hover:text-dc-text-feedback-critical">
        <Icon name="circle-error" size={24} />
      </a>
    </Tooltip>
  );
}
