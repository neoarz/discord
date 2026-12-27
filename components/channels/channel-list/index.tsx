import { useLayoutEffect, useRef, useState, type ComponentProps, type HTMLAttributes, type MouseEvent, type MouseEventHandler, type ReactNode } from 'react';
import { cn } from '#utils';
import type { User } from '#components/avatar';
import { AvatarPile } from '#components/avatar-pile';
import { Badge } from '#components/badge';
import { ChannelIcon, type ChannelType } from '#components/channel-icon';
import { Icon, type IconName } from '#components/icon';
import { MarkdownInline } from '#components/markdown';
import { NumberBadge, shorten } from '#components/number-badge';
import { Tooltip, type TooltipSide } from '#components/tooltip';
import { ChannelListUserLimit } from './channel-list-voice';

export { ChannelListNotice, type ChannelListNoticeProps } from './channel-list-notice';
export { ChannelListAudience, ChannelListUserLimit, ChannelListVoiceUser, type ChannelListUserLimitProps, type ChannelListVoiceUserProps } from './channel-list-voice';

export interface ChannelListProps extends ComponentProps<'nav'> {
  /** The name in the bar above the channels. Without it there is no bar, and `badge`, `editable` and `open` do nothing. */
  serverName?: string;
  /** The URL of a wide picture behind the name. */
  banner?: string;
  /** Goes before the name, such as a ServerBadge for a verified server. */
  badge?: ReactNode;
  /** Shows the invite button beside the name. */
  editable?: boolean;
  /** Turns the arrow beside the name up, as while the menu of the server is open. */
  open?: boolean;
  /** Called by the name. Discord opens the menu of the server there. */
  onNameClick?: () => void;
  /** Called by the invite button of `editable`. */
  onInvite?: () => void;
}

export function ChannelList({ serverName, banner, badge, editable, open, onNameClick, onInvite, className, children, ...props }: ChannelListProps) {
  return (
    <nav className={cn('relative w-60 shrink-0 overflow-hidden rounded-tl-[12px] border-t border-l border-dc-border-subtle bg-dc-background-base-lowest font-dc text-[16px]/[20px]', className)} {...props}>
      <div className="group/top">
        {banner && <ChannelListBanner src={banner} />}
        {serverName && (
          <header className={cn('relative flex h-[49px] items-center gap-1 border-b border-dc-border-subtle px-2 font-semibold text-dc-text-strong', banner && 'mb-[84px] border-b-0 text-white drop-shadow-[0_1px_3px_#00000099]')}>
            <button type="button" aria-label={`${serverName}, server actions`} aria-expanded={open} className="flex h-8 min-w-0 cursor-pointer items-center gap-0.5 rounded-[8px] px-2 dc-focus-ring hover:bg-dc-background-mod-subtle" onClick={onNameClick}>
              {badge && <span className="mr-1.5 flex shrink-0 [--dc-server-badge-size:18px] [--dc-server-badge-sign:13px]">{badge}</span>}
              <span className="truncate">{serverName}</span>
              <Icon name={open ? 'chevron-small-up' : 'chevron-small-down'} size={16} className="shrink-0" />
            </button>
            {editable && (
              <ChannelAction
                icon="group-plus"
                label="Invite to Server"
                side="bottom"
                size={20}
                onClick={onInvite}
                className={cn('ml-auto flex size-8 shrink-0 items-center justify-center rounded-[8px] text-dc-text-strong hover:bg-dc-background-mod-subtle hover:text-dc-text-strong active:text-dc-text-strong', banner && 'text-white hover:text-white active:text-white')}
              />
            )}
          </header>
        )}
      </div>
      {children}
    </nav>
  );
}

function ChannelListBanner({ src }: { src: string }) {
  return (
    <span className="absolute inset-x-0 top-0 h-[130px] overflow-hidden bg-dc-interactive-background-active shadow-dc-low">
      <img className="size-full object-cover" src={src} alt="" />
      <span className="absolute inset-x-px top-0 h-[49px] opacity-50 backdrop-blur-[2px]" />
      <span className="absolute -inset-x-15 -top-[45px] h-[98px] rounded-[50%] bg-black/52 mix-blend-multiply blur-[10px]" />
      <span className="absolute top-0 right-0 left-px h-[49px] border-b border-dc-border-subtle opacity-0 backdrop-blur-[30px] group-hover/top:opacity-100 group-hover/top:transition-opacity group-hover/top:duration-150 group-hover/top:ease-in-out" />
    </span>
  );
}

const TOOLTIP_DELAY_MS = 500;
const COLLAPSED_CLASS = '[&>:not([data-discord-keep],:has([data-discord-keep]))]:hidden';

export interface ChannelListCategoryProps {
  /** The line above the channels. It folds the category when you click it. */
  name: string;
  /** Shows the plus button that creates a channel. */
  editable?: boolean;
  /** Dims the name. */
  muted?: boolean;
  /** Starts folded. Channels that are selected, connected or have something new stay visible. */
  defaultCollapsed?: boolean;
  /** People in the hidden voice channels, shown below the folded category. Leave out the selected and connected channels. */
  voiceUsers?: readonly User[];
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
  /** Called when a click folds or unfolds it. */
  onToggle?: (collapsed: boolean) => void;
  /** Called by the plus button of `editable`. */
  onCreate?: () => void;
  /** ChannelListItems, with the voice users and threads that belong to them. */
  children?: ReactNode;
}

export function ChannelListCategory({ name, editable, muted, defaultCollapsed = false, voiceUsers, hovered, onToggle, onCreate, children }: ChannelListCategoryProps) {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
  const list = useRef<HTMLDivElement>(null);

  // People stay with a channel that stays. CSS cannot tell which channel is theirs.
  useLayoutEffect(() => {
    let isKept = false;
    for (const row of list.current?.children ?? []) {
      if (row.matches('[data-discord-voice-user]') || row.querySelector('[data-discord-voice-user]')) row.toggleAttribute('data-discord-keep', isKept);
      else isKept = row.matches('[data-discord-keep]') || row.querySelector('[data-discord-keep]') !== null;
    }
  });

  function toggle() {
    setIsCollapsed(!isCollapsed);
    onToggle?.(!isCollapsed);
  }

  return (
    <section className="pt-4">
      <h2 className="group/category relative flex h-6 items-center gap-1 pr-3 pl-4 text-[14px]/[18px] font-medium text-dc-channels after:pointer-events-none after:absolute after:inset-x-1 after:inset-y-0 after:rounded-[4px] after:outline-dc-focus-ring has-[[aria-expanded]:focus-visible]:after:outline-4" data-discord-hovered={hovered || undefined}>
        <button
          type="button"
          aria-expanded={!isCollapsed}
          className={cn('flex min-w-0 flex-1 cursor-pointer items-center gap-1 outline-none group-dc-hover/category:text-dc-interactive-text-hover', muted && 'text-dc-text-muted opacity-50')}
          onClick={toggle}
        >
          <Tooltip label={name} delay={TOOLTIP_DELAY_MS} whenTruncated><span className="truncate">{name}</span></Tooltip>
          <Icon name="chevron-small-down" size={12} className={cn('shrink-0 transition-transform duration-100 ease-linear', isCollapsed && '-rotate-90')} />
        </button>
        {editable && <ChannelAction icon="plus-medium" label="Create Channel" className="ml-auto flex size-6 items-center justify-center text-dc-channels" onClick={onCreate} />}
      </h2>
      <div ref={list} className={cn(isCollapsed && COLLAPSED_CLASS)}>{children}</div>
      {isCollapsed && voiceUsers && voiceUsers.length > 0 && <AvatarPile className="h-[34px] pl-4" users={voiceUsers} max={8} showVoiceIcon />}
    </section>
  );
}

interface ChannelActionProps {
  icon: IconName;
  label: string;
  side?: TooltipSide;
  size?: number;
  className?: string | false;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

function ChannelAction({ icon, label, side, size = 16, className, onClick }: ChannelActionProps) {
  return (
    <Tooltip label={label} side={side}>
      <button type="button" aria-label={label} className={cn('dc-focus-ring cursor-pointer rounded-[4px] text-dc-interactive-text hover:text-dc-interactive-text-hover active:text-dc-interactive-text-active', className)} onClick={onClick}>
        <Icon name={icon} size={size} />
      </button>
    </Tooltip>
  );
}

const ACTION_SELECTED_CLASS = 'text-dc-icon-strong hover:text-dc-icon-strong';
const ROW_CLASS = 'group/channel flex cursor-pointer flex-col rounded-[8px] px-2 py-1 text-dc-channels -outline-offset-1 outline-dc-focus-ring focus-visible:outline-4 in-[a:focus-visible]:outline-4 dc-hover:bg-dc-interactive-background-hover active:bg-dc-interactive-background-active';
const ROW_SELECTED_CLASS = 'bg-dc-interactive-background-selected dc-hover:bg-dc-interactive-background-selected active:bg-dc-interactive-background-selected';
/** Names that stand out are a step bolder in light, but not on a sharp screen. */
const NAME_STRONG_CLASS = '[@media(-webkit-max-device-pixel-ratio:1.5)]:dc-light:font-semibold';
const NAME_CLASS = 'min-w-0 flex-1 truncate text-[16px]/[24px] font-medium group-dc-hover/channel:text-dc-interactive-text-hover';

/** The row holds buttons, so it cannot be one itself. Without a callback it stays free for a link around it. */
function toRowButton(onClick: (() => void) | undefined): HTMLAttributes<HTMLElement> {
  if (!onClick) return {};
  return {
    role: 'button',
    tabIndex: 0,
    onClick,
    onKeyDown(event) {
      if (event.target !== event.currentTarget || (event.key !== 'Enter' && event.key !== ' ')) return;
      event.preventDefault();
      onClick();
    },
  };
}

const CHANNEL_LABELS = {
  text: 'Text',
  voice: 'Voice',
  stage: 'Stage',
  forum: 'Forum',
  media: 'Media Channel',
  announcements: 'Announcements',
  rules: 'Rules',
  app: 'App',
  store: 'Store',
  linked: 'Text (Linked to Game)',
} as const satisfies Partial<Record<ChannelType, string>>;

function channelLabel({ name, type = 'text', unread, mentionCount = 0, duration, ageRestricted, spoiler, private: isPrivate, userCount = 0, userLimit }: Omit<ChannelListItemProps, 'type'> & { type?: ChannelListItemProps['type'] | 'thread' }) {
  const kind = type === 'linked' || type === 'rules' ? 'text' : type === 'announcements' ? 'announcement' : type;
  const title = `${name} (${kind}${type === 'thread' ? '' : ' channel'})`;
  const mentions = mentionCount > 0 ? `${mentionCount} ${mentionCount === 1 ? 'mention' : 'mentions'}` : undefined;
  const capacity = userCount > 0 && userLimit && userLimit > 0 ? `${userCount} of ${userLimit} users` : undefined;
  const parts = type === 'voice'
    ? [title, mentions, unread && 'unread', capacity, duration && `call duration ${duration}`]
    : [type !== 'stage' && type !== 'store' && (mentions ?? (unread && 'unread')), title];
  return [...parts, ageRestricted && 'age-restricted', spoiler && 'spoiler', isPrivate && 'Private Channel (locked)'].filter(Boolean).join(', ');
}

export type ChannelListAction = 'chat' | 'invite' | 'edit' | 'status';

/** The tooltip of the icon. Its order is not the order of the drawings: a locked channel says so even when the icon has a warning sign. */
function describeChannel({ type = 'text', private: isPrivate, spoiler, ageRestricted, locked }: ChannelListItemProps): string {
  const label = CHANNEL_LABELS[type];
  if (type === 'rules' || type === 'store' || type === 'linked') return label;
  if (locked && (type === 'voice' || type === 'stage')) return `${label} (Locked)`;
  if (ageRestricted && type !== 'stage') return `${label} (Age-Restricted)`;
  if (spoiler && type !== 'stage') return `${label} (Spoiler)`;
  return isPrivate ? `${label} (Limited)` : label;
}

export interface ChannelListItemProps {
  /** The name of the channel, without the `#`. It is cut off when it does not fit. */
  name: string;
  /** The kind of channel. It sets the icon and its tooltip. */
  type?: keyof typeof CHANNEL_LABELS;
  /** Adds a lock to the icon, for a channel only some people can see. */
  private?: boolean;
  /** Adds a warning sign to the icon. It takes the place of the lock of `private`. */
  ageRestricted?: boolean;
  /** Draws the icon of a spoiler channel, in place of the lock of `private`. */
  spoiler?: boolean;
  /** Draws only a lock, for a voice channel or stage you see but cannot join. It has no buttons. */
  locked?: boolean;
  /** Draws the row as the open channel. */
  selected?: boolean;
  /** Makes the name and icon bright, for the voice channel you are in. */
  connected?: boolean;
  /** Draws a small mark at the edge and makes the name bright. `muted` hides both, and a voice channel or stage only has them while you are connected. */
  unread?: boolean;
  /** For a server that only notifies about mentions: the mark of `unread` is gray and the name stays gray. */
  onlyMentions?: boolean;
  /** The red number at the right. */
  mentionCount?: number;
  /** Dims the channel, unless it is selected or connected. */
  muted?: boolean;
  /** How long people have been in the voice channel, such as `5:23`. It is green at the right. */
  duration?: string;
  /** Marks an event in green on the icon and, for a voice channel, on the name. */
  live?: boolean;
  /** A second line: the status of a voice channel, in Discord Markdown, or the topic of a stage, as plain text. */
  subtext?: string;
  /** The people in a voice channel. It is drawn only together with `userLimit`. */
  userCount?: number;
  /** How many people fit in a voice channel, drawn in a box beside `userCount`. A selected or locked channel leaves it out. */
  userLimit?: number;
  /** Adds a camera to the limit, when it is there because someone has their camera on. */
  videoLimit?: boolean;
  /** New posts in a forum or media channel, as `3 New`. With `onlyMentions` it is only a gray number. */
  newCount?: number;
  /** A badge at the right: `New` for a channel you have not opened, `Live` when someone shares their screen. */
  badge?: 'New' | 'Live';
  /** Shows the invite and settings buttons while you point at the row. They stay on a selected or connected channel that has nothing else at the right. A connected voice channel without `subtext` gets the line "Set a channel status". */
  editable?: boolean;
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
  /** Called by a click on the channel, or by Enter or Space while it has the focus. */
  onClick?: () => void;
  /** Called by the buttons of `editable`, with `chat`, `invite` or `edit`, and with `status` by the status of the voice channel you are in. */
  onAction?: (action: ChannelListAction) => void;
}

export function ChannelListItem(props: ChannelListItemProps) {
  const { name, type = 'text', private: isPrivate, spoiler, locked, ageRestricted, selected, connected, unread, onlyMentions, mentionCount = 0, muted, duration, live, subtext, userCount = 0, userLimit, videoLimit, newCount = 0, badge, editable, hovered, onClick, onAction } = props;
  const isVoice = type === 'voice' || type === 'stage';
  const isStrong = selected || connected;
  const isLocked = locked && isVoice;
  const isDimmed = muted && !isStrong && !isLocked;
  const isMarked = (unread || mentionCount > 0) && !muted && (!isVoice || connected);
  const isLoud = isMarked && (!onlyMentions || mentionCount > 0);
  const isKept = selected || connected || mentionCount > 0 || (isMarked && !isVoice);
  const limit = isLocked || selected ? undefined : userLimit;
  const posts = muted ? 0 : newCount;
  const isIdle = mentionCount === 0 && limit === undefined && posts === 0 && !badge && !duration;
  const status = subtext && (type === 'voice' ? <MarkdownInline type="voice-status">{subtext}</MarkdownInline> : subtext);
  const canSetStatus = connected && type === 'voice' && editable && !isLocked;
  return (
    <div className="relative mx-2 py-px" data-discord-keep={isKept ? '' : undefined}>
      {isMarked && <span className={cn('absolute top-1/2 -left-[7px] h-2 w-1 -translate-y-1/2 rounded-r-[4px]', isLoud ? 'bg-dc-interactive-text-active' : 'bg-dc-channels')} />}
      <div aria-label={channelLabel(props)} aria-current={selected ? 'page' : undefined} className={cn(ROW_CLASS, selected && ROW_SELECTED_CLASS, isLocked && 'cursor-not-allowed')} data-discord-hovered={hovered || undefined} {...toRowButton(onClick)}>
        <div className="flex items-center gap-2">
          <Tooltip label={describeChannel(props)} delay={TOOLTIP_DELAY_MS}>
            <ChannelIcon
              type={type}
              private={isPrivate}
              ageRestricted={ageRestricted}
              spoiler={spoiler}
              locked={locked}
              className={cn(isLoud && 'text-dc-icon-subtle', isStrong && 'text-dc-icon-strong', isDimmed && 'text-dc-icon-muted opacity-50', type === 'voice' && (live || duration) && 'text-dc-text-feedback-positive', type === 'stage' && live && 'text-dc-green-360')}
            />
          </Tooltip>
          <Tooltip label={name} delay={TOOLTIP_DELAY_MS} whenTruncated>
            <span className={cn(NAME_CLASS, isLoud && 'text-dc-interactive-text-active group-dc-hover/channel:text-dc-interactive-text-active', isStrong && 'text-dc-text-strong group-dc-hover/channel:text-dc-text-strong', isDimmed && 'text-dc-text-muted opacity-50', type === 'voice' && live && 'text-dc-text-feedback-positive group-dc-hover/channel:text-dc-text-feedback-positive')}>{name}</span>
          </Tooltip>
          {editable && !isLocked && (
            <ChannelListItemActions type={type} className={cn(isStrong && isIdle ? 'flex' : 'hidden')} actionClassName={isStrong && ACTION_SELECTED_CLASS} onAction={onAction} />
          )}
          {!isIdle && (
            <span className={cn('ml-3 flex shrink-0 items-center', editable && !isLocked && 'group-dc-hover/channel:hidden')}>
              <ChannelListItemInfo mentionCount={mentionCount} userCount={userCount} userLimit={limit} videoLimit={videoLimit} newCount={posts} badge={badge} duration={duration} onlyMentions={onlyMentions} />
            </span>
          )}
        </div>
        {canSetStatus ? (
          <button type="button" className={cn(SUBTEXT_CLASS, 'dc-focus-ring flex cursor-pointer items-center gap-1 rounded-[4px] text-left hover:text-dc-interactive-text-hover')} onClick={stopAnd(() => onAction?.('status'))}>
            <span className="truncate">{status ?? 'Set a channel status'}</span>
            {!status && <Icon name="pencil" size={12} className="shrink-0" />}
          </button>
        ) : status && <div className={cn(SUBTEXT_CLASS, type === 'stage' && 'text-dc-text-muted', connected && 'hover:text-dc-interactive-text-hover')}>{status}</div>}
      </div>
    </div>
  );
}

const SUBTEXT_CLASS = 'ml-7 truncate text-[12px]/[16px] font-medium text-dc-channels';

/** A button on the row must not open the channel too, neither by the row's own click nor by a link around it. */
const stopAnd = (run: () => void) => (event: MouseEvent) => {
  event.preventDefault();
  event.stopPropagation();
  run();
};

interface ChannelListItemActionsProps {
  type: ChannelListItemProps['type'];
  className: string;
  actionClassName?: string | false;
  onAction?: (action: ChannelListAction) => void;
}

function ChannelListItemActions({ type, className, actionClassName, onAction }: ChannelListItemActionsProps) {
  return (
    <span className={cn('ml-1 shrink-0 gap-2 group-dc-hover/channel:flex', className)}>
      {(type === 'voice' || type === 'stage' || type === 'app') && <ChannelAction icon="chat" label="Open Chat" className={actionClassName} onClick={stopAnd(() => onAction?.('chat'))} />}
      <ChannelAction icon="user-plus" label={type === 'voice' ? 'Invite to Voice' : 'Invite to Channel'} className={actionClassName} onClick={stopAnd(() => onAction?.('invite'))} />
      <ChannelAction icon="settings" label="Edit Channel" className={actionClassName} onClick={stopAnd(() => onAction?.('edit'))} />
    </span>
  );
}

type ChannelListItemInfoProps = Required<Pick<ChannelListItemProps, 'mentionCount' | 'userCount' | 'newCount'>> & Pick<ChannelListItemProps, 'userLimit' | 'videoLimit' | 'badge' | 'duration' | 'onlyMentions'>;

function ChannelListItemInfo({ mentionCount, userCount, userLimit, videoLimit, newCount, badge, duration, onlyMentions }: ChannelListItemInfoProps) {
  if (mentionCount > 0) return <NumberBadge count={mentionCount} />;
  if (badge === 'New') return <Badge variant="primary">New</Badge>;
  if (newCount > 0) return <span className={cn('text-[12px]/[16px] font-semibold', onlyMentions ? 'text-dc-text-muted' : 'text-dc-text-brand uppercase')}>{onlyMentions ? shorten(newCount).toLowerCase() : `${shorten(newCount)} New`}</span>;
  if (userLimit !== undefined) return <ChannelListUserLimit count={userCount} limit={userLimit} video={videoLimit} />;
  if (badge === 'Live') return <Badge variant="notification">Live</Badge>;
  return <span className="text-[12px]/[16px] font-normal text-dc-text-feedback-positive tabular-nums">{duration}</span>;
}

export interface ChannelListLinkProps extends ComponentProps<'button'> {
  /** Such as `calendar` for Events, `channel-list-magnifying-glass` for Channels & Roles or `sign-post` for Server Guide. */
  icon: IconName;
  /** The text beside the icon. */
  label: string;
  /** Draws the row as the open page. */
  selected?: boolean;
  /** A mark at the left edge, for example when a new event is posted. */
  unread?: boolean;
  /** A gray number at the right, such as how many events there are. Zero draws nothing. */
  count?: number;
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
}

/** A page of the server above its channels. Children go to the right, such as a Badge. */
export function ChannelListLink({ icon, label, selected, unread, count = 0, hovered, children, className, ...props }: ChannelListLinkProps) {
  return (
    <div className="relative mx-2 py-px">
      {unread && <span className="absolute top-1/2 -left-[7px] h-2 w-1 -translate-y-1/2 rounded-r-[4px] bg-dc-interactive-text-active" />}
      <button type="button" data-discord-hovered={hovered || undefined} className={cn('dc-focus-ring', ROW_CLASS, 'w-full flex-row items-center gap-2 text-left', selected && ROW_SELECTED_CLASS, className)} {...props}>
        <Icon name={icon} size={20} className={cn('shrink-0 text-dc-channel-icon', selected && 'text-dc-icon-strong')} />
        <span className={cn(NAME_CLASS, selected && NAME_STRONG_CLASS, selected && 'text-dc-interactive-text-active')}>{label}</span>
        {children}
        {count > 0 && <NumberBadge count={count} className="bg-dc-badge-secondary-background text-dc-badge-secondary-text" />}
      </button>
    </div>
  );
}

export function ChannelListSeparator() {
  return <hr className="mx-4 mt-[11px] mb-3 border-t border-dc-border-subtle" />;
}

/** The threads under a channel, joined by a line. Children are ChannelListThreads. */
export function ChannelListThreads({ children }: {
  /** A ChannelListThread for each thread of one channel, right after its ChannelListItem. */
  children: ReactNode;
}) {
  return (
    <div className="relative">
      <span className="absolute top-0 bottom-6 left-6 w-0.5 rounded-[2px] bg-dc-spine" />
      {children}
    </div>
  );
}

export interface ChannelListThreadProps {
  /** The name of the thread. It is cut off when it does not fit. */
  name: string;
  /** Draws the row as the open thread. */
  selected?: boolean;
  /** Draws a small mark at the edge and makes the name bright. `muted` hides both. */
  unread?: boolean;
  /** The red number at the right. */
  mentionCount?: number;
  /** Dims the name, unless the thread is selected. */
  muted?: boolean;
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
  /** Called by a click on the thread, or by Enter or Space while it has the focus. */
  onClick?: () => void;
}

export function ChannelListThread({ name, selected, unread, mentionCount = 0, muted, hovered, onClick }: ChannelListThreadProps) {
  const isLoud = (unread || mentionCount > 0) && !muted;
  return (
    <div className="group/thread relative mr-2 ml-9 py-px" data-discord-keep={selected || isLoud ? '' : undefined}>
      <ChannelListThreadLine className="top-0" />
      <ChannelListThreadLine className="top-1.5 [transform:rotateX(180deg)_translateY(-9px)] group-last/thread:hidden" />
      {isLoud && !selected && <span className="absolute top-1/2 -left-[35px] h-2 w-1 -translate-y-1/2 rounded-r-[4px] bg-dc-interactive-text-active" />}
      <div aria-label={channelLabel({ name, type: 'thread', unread, mentionCount })} aria-current={selected ? 'page' : undefined} className={cn(ROW_CLASS, 'flex-row items-center gap-2', selected && ROW_SELECTED_CLASS)} data-discord-hovered={hovered || undefined} {...toRowButton(onClick)}>
        <span className={cn(NAME_CLASS, 'text-[14px]/[24px]', (selected || isLoud) && NAME_STRONG_CLASS, (selected || isLoud) && 'text-dc-interactive-text-active', muted && !selected && 'text-dc-text-muted opacity-50')}>{name}</span>
        {mentionCount > 0 && <NumberBadge count={mentionCount} />}
      </div>
    </div>
  );
}

function ChannelListThreadLine({ className }: { className: string }) {
  return (
    <svg className={cn('absolute -left-3 fill-dc-spine', className)} width="10" height="19" viewBox="0 0 10 19" aria-hidden>
      <path d="M0 13H2c0 1.6569 1.3432 3 3 3v2c-2.7614 0-5-2.2386-5-7ZM0 2H2V13H0V2ZM2 2H0C0 1.4477.4477 1 1 1c.5523 0 1 .4477 1 1ZM6 18V16H9v2H6Zm3 0V16s1 0 1 1-1 1-.989 1.004ZM6 16v2H5V16H6Z" />
    </svg>
  );
}

const SKELETON_GROUPS = [
  { id: 'first', widths: [100, 74, 100, 70, 112, 175] },
  { id: 'second', widths: [100, 74, 100, 70, 112, 56] },
] as const;

export interface ChannelListSkeletonProps {
  /** Adds a little space at the top, for a list with a banner. */
  banner?: boolean;
}

export function ChannelListSkeleton({ banner }: ChannelListSkeletonProps) {
  return (
    <div aria-hidden className={cn('animate-[dc-channels-loading_5s_ease-in-out_infinite_alternate] overflow-hidden px-2 py-4', banner && 'pt-5')}>
      {SKELETON_GROUPS.map(({ id, widths }) => (
        <div key={id} className="not-first:mt-[35px]">
          <div className="mb-[18px] h-4 w-[77px] rounded-[4px] bg-dc-background-mod-strong" />
          {widths.map((width, index) => (
            <div key={index} className="mb-[18px] flex items-center">
              <span className="mx-2 size-4 rounded-[16px] bg-dc-background-mod-strong" />
              <span className="h-4 rounded-[8px] bg-dc-background-mod-strong" style={{ width }} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
