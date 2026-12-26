import { Children, type ComponentProps } from 'react';
import { cn } from '#utils';
import { ChannelIcon, type ChannelType } from '#components/channel-icon';
import { Icon, type IconName } from '#components/icon';
import { NumberBadge } from '#components/number-badge';
import { ServerIcon } from '#components/server-icon';
import { Tooltip } from '#components/tooltip';

export interface ChannelTabBarProps extends ComponentProps<'div'> {
  /** Called by the plus button after the last tab. */
  onAdd?: () => void;
  /** How many tabs can be open. With that many, the plus button is off and its tooltip says why. */
  limit?: number;
}

/** Children are ChannelTabBarTabs. It goes into the `tabs` of a TitleBar with `size="lg"`. */
export function ChannelTabBar({ onAdd, limit, className, children, ...props }: ChannelTabBarProps) {
  const isFull = limit !== undefined && Children.count(children) >= limit;
  return (
    <div role="group" aria-label="Channel tabs" className={cn('flex h-full min-w-0 flex-1 items-center gap-2 bg-dc-background-base-lowest pr-8 font-dc', className)} {...props}>
      {children}
      <Tooltip label={isFull ? `You can have up to ${limit} tabs open. Close one to open another.` : 'New Tab'} shortcut={isFull ? undefined : 'mod+t'} side="bottom">
        <button
          type="button"
          aria-label="New Tab"
          aria-disabled={isFull}
          className={cn('dc-focus-ring flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[6px] text-dc-icon-muted', isFull ? 'cursor-default opacity-50' : 'hover:bg-dc-interactive-background-hover hover:text-dc-interactive-icon-hover active:bg-dc-interactive-background-active active:text-dc-interactive-icon-active')}
          onClick={isFull ? undefined : onAdd}
        >
          <Icon name="plus-large" size={16} />
        </button>
      </Tooltip>
    </div>
  );
}

const ONLY_TAB_CLASS = '[&:first-child:not(:has(+[data-tab]))_[data-discord-action]]:hidden!';

export interface ChannelTabBarTabProps {
  /** The name of the channel, person or page. */
  name: string;
  /** The server of a channel. Its icon stands first, and its name is in the tooltip. */
  serverName?: string;
  /** The picture of the server. Without one, the initials of `serverName` are drawn. */
  iconUrl?: string;
  /** The kind of channel, drawn as a small icon before the name. */
  type?: ChannelType;
  /** The round picture of a person or group. */
  avatar?: string;
  /** An icon for a page, such as `friends`. */
  icon?: IconName;
  /** The tab you look at. It gets a background, and hides what is unread. */
  selected?: boolean;
  /** Draws a pin in place of the picture. The button at the end becomes "Tab actions" in place of "Close Tab". */
  pinned?: boolean;
  /** Draws a white dot, unless there are mentions or someone is typing. */
  unread?: boolean;
  /** The number in the red badge. It hides the dots. */
  mentionCount?: number;
  /** Draws three moving dots, unless there are mentions. */
  typing?: boolean;
  /** How long you have been in the voice channel, such as "12:04". Needs `connected`, and is hidden in a narrow tab. */
  duration?: string;
  /** You are in this voice channel. Its icon turns green. */
  connected?: boolean;
  /** You share your screen in it. A green screen takes the place of the channel icon. */
  live?: boolean;
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
  /** Called when you click the tab. */
  onClick?: () => void;
  /** Called by "Close Tab", the button at the end of a tab that is not pinned. */
  onClose?: () => void;
  /** Called by "Tab actions", the button at the end of a pinned tab. Discord opens a menu there. */
  onMore?: () => void;
}

export function ChannelTabBarTab({ name, serverName, iconUrl, type, avatar, icon, selected, pinned, unread, mentionCount = 0, typing, duration, connected, live, hovered, onClick, onClose, onMore }: ChannelTabBarTabProps) {
  const label = serverName && serverName !== name ? `${name} in ${serverName}` : name;
  const mentions = !selected && mentionCount > 0;
  const showTyping = !selected && !mentions && typing;
  const showUnread = !selected && !mentions && !typing && unread;
  const action = pinned ? { icon: 'more-horizontal', label: 'Tab actions' } as const : { icon: 'x-small', label: 'Close Tab' } as const;
  return (
    <div
      data-tab=""
      data-discord-hovered={hovered || undefined}
      className={cn(
        'group/tab @container relative grid h-8 grid-cols-[minmax(0,1fr)_auto] max-w-60 min-w-0 flex-[0_1_240px] items-center rounded-[8px] text-dc-text-muted',
        'not-first:before:absolute not-first:before:top-1/2 not-first:before:-left-1 not-first:before:h-6 not-first:before:w-px not-first:before:-translate-y-1/2 not-first:before:bg-dc-border-subtle not-first:dc-hover:before:opacity-0 [[data-discord-hovered]+&]:before:opacity-0 [:hover+&]:before:opacity-0',
        pinned ? 'min-w-12' : ONLY_TAB_CLASS,
        selected
          ? 'bg-dc-background-base-low text-dc-text shadow-[inset_0_0_0_1px_var(--dc-border-muted)] not-first:before:opacity-0 [&+[data-tab]]:before:opacity-0'
          : 'dc-hover:bg-dc-interactive-background-hover dc-hover:text-dc-interactive-text-hover',
      )}
    >
      <Tooltip label={label} side="bottom" delay={500}>
        <button type="button" aria-label={label} aria-current={selected ? 'page' : undefined} className="dc-focus-ring col-span-full row-start-1 grid min-w-0 cursor-pointer grid-cols-subgrid items-center self-stretch rounded-[8px] px-2 [@container(width<=48px)]:px-0" onClick={onClick}>
          <span className={cn('flex min-w-0 items-center gap-2 overflow-hidden [@container(width<=48px)]:col-span-full [@container(width<=48px)]:justify-center', selected && !pinned && '[@container(width<=48px)]:invisible')}>
            {pinned && <Icon name="pin" size={18} className="shrink-0" />}
            <span className={cn('flex min-w-0 flex-auto items-center gap-2 overflow-hidden mask-[linear-gradient(to_left,transparent,#000_12px)] [@container(width<=48px)]:flex-none [@container(width<=48px)]:mask-none', pinned && '[@container(width<=48px)]:hidden')}>
              {!pinned && icon && <Icon name={icon} size={18} className="shrink-0" />}
              {!pinned && avatar && <img className="size-[18px] shrink-0 rounded-full" src={avatar} alt="" />}
              {!pinned && serverName && <ServerIcon name={serverName} src={iconUrl} size={16} style={{ width: 18, height: 18 }} className={cn('items-start rounded-[4px]', selected && !iconUrl && 'bg-dc-background-brand text-dc-text-overlay-light')} />}
              <span className="flex min-w-0 items-center gap-1 overflow-hidden [@container(width<=48px)]:hidden">
                {live && <Icon name="screen-arrow" size={16} className="shrink-0 text-dc-icon-feedback-positive" />}
                {type && !live && <ChannelIcon type={type} size={16} className={cn('shrink-0 text-dc-icon-muted', selected && 'text-dc-icon', connected && 'text-dc-icon-feedback-positive')} />}
                <span className={cn('overflow-hidden text-[14px]/[18px] font-medium whitespace-nowrap', (mentions || (unread && !selected)) && 'text-dc-text-strong')}>{name}</span>
              </span>
            </span>
          </span>
        </button>
      </Tooltip>
      <span className={cn('pointer-events-none col-start-2 row-start-1 mr-2 flex items-center', selected && !pinned ? '[@container(width<=48px)]:col-span-full [@container(width<=48px)]:mr-0 [@container(width<=48px)]:justify-self-center' : '[@container(width<=48px)]:hidden')}>
        <span className="contents @[56px]:group-dc-hover/tab:hidden @[56px]:group-has-focus-visible/tab:hidden">
          {mentions && <span className="-mr-[3px] ml-1 flex min-w-6 justify-center"><NumberBadge count={mentionCount} /></span>}
          {showUnread && <span className="-mr-[3px] ml-px flex size-6 items-center justify-center"><span className="size-1.5 rounded-full bg-dc-text-strong" /></span>}
          {showTyping && <span className="-mr-[3px] ml-px flex size-6 items-center justify-center gap-0.5">{['-1.2s', '-1.05s', '-0.9s'].map((animationDelay) => <span key={animationDelay} className="size-1 animate-dc-typing rounded-full bg-current" style={{ animationDelay }} />)}</span>}
          {connected && duration && !mentions && !showTyping && !showUnread && <span className="ml-1 text-[12px]/[16px] font-normal text-dc-text-feedback-positive tabular-nums @max-[176px]:hidden">{duration}</span>}
        </span>
        <Tooltip label={action.label} side="bottom" shortcut={pinned ? undefined : 'mod+w'}>
          <button
            type="button"
            data-discord-action=""
            aria-label={action.label}
            className={cn(
              'dc-focus-ring pointer-events-auto relative hidden h-6 w-0 cursor-pointer items-center justify-center overflow-hidden rounded-[4px] text-dc-icon-muted hover:bg-dc-background-mod-strong hover:text-dc-icon-strong @[56px]:flex',
              'group-dc-hover/tab:-mr-[3px] group-dc-hover/tab:ml-px group-dc-hover/tab:w-6 group-has-focus-visible/tab:-mr-[3px] group-has-focus-visible/tab:ml-px group-has-focus-visible/tab:w-6',
              selected && !pinned && '[@container(width<=48px)]:mx-0! [@container(width<=48px)]:flex [@container(width<=48px)]:w-6',
            )}
            onClick={pinned ? onMore : onClose}
          >
            <Icon name={action.icon} size={18} />
          </button>
        </Tooltip>
      </span>
    </div>
  );
}
