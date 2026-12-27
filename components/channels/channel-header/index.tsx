import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import groupDefault from '#assets/group-default.png';
import { cn } from '#utils';
import { Avatar, type Status, type User } from '#components/avatar';
import { Button } from '#components/button';
import { DisplayName, type DisplayNameStyle } from '#components/display-name';
import { Icon, type IconName } from '#components/icon';
import { Markdown } from '#components/markdown';
import { Tooltip, type TooltipSide } from '#components/tooltip';

export interface ChannelHeaderProps extends ComponentProps<'header'> {
  /** The name of the channel, page, person or group. It stays on one line and gets no dots when it does not fit. */
  name: string;
  /** The icon before the name, such as `thread`, `forum`, `voice-normal`, `friends` or `text-lock`. */
  icon?: IconName;
  /** For a page such as Friends: the icon stands further in, and content that does not fit scrolls sideways. */
  page?: boolean;
  /** The URL of a small round picture, for a person or group. It replaces the icon. */
  avatar?: string;
  /** Members of a group conversation. The name and picture open Edit Group. The first two pictures stand in for a missing `avatar`. */
  group?: readonly User[];
  /** A person's status or activity next to their name. */
  activity?: ReactNode;
  /** The dot on the avatar. */
  status?: Status;
  /** Draws a phone in place of the dot, for someone who is `online` there. */
  mobile?: boolean;
  /** Only the font of a person's Nitro name is used here. */
  nameStyle?: DisplayNameStyle;
  /** The channel a thread or post belongs to, before the name. `icon` is then the icon of that channel. */
  parentName?: string;
  /** Adds a lock to the thread icon after `parentName`. */
  privateThread?: boolean;
  /** Shows the Follow button of an announcement channel and handles its click. */
  onFollow?: () => void;
  /** The gray text after the name, in Discord Markdown. It stays on one line and is cut off. */
  topic?: string;
  /** Goes after the name and topic, such as the tabs of the Friends page. */
  controls?: ReactNode;
  /** Called with `parent`, `name` or `topic` by a click on that text. With it, the name gets a hand too. */
  onAction?: (action: ChannelHeaderAction) => void;
}

export type ChannelHeaderAction = 'parent' | 'name' | 'topic';

const DOT_CLASS = 'mr-1 ml-3 size-1 shrink-0 rounded-full bg-dc-background-mod-strong';

/** Children go in the toolbar on the right. */
export function ChannelHeader({ name, icon = 'text', page, avatar, group, activity, status, mobile, nameStyle, parentName, privateThread, onFollow, topic, controls, onAction, className, children, ...props }: ChannelHeaderProps) {
  const title = nameStyle ? <DisplayName font={nameStyle.font}>{name}</DisplayName> : name;

  /** A link in the topic opens itself. */
  function openTopic(event: MouseEvent) {
    if (event.target instanceof Element && !event.target.closest('a, button')) onAction?.('topic');
  }

  return (
    <header
      className={cn('flex h-[49px] items-center border-b border-dc-border-subtle bg-dc-background-base-lower p-2 font-dc text-[16px]/[20px] text-dc-text', className)}
      {...props}
    >
      <div className={cn('relative flex min-w-0 flex-1 items-center overflow-hidden', page ? 'overflow-x-auto [scrollbar-width:none]' : 'after:absolute after:inset-y-0 after:right-0 after:w-2 after:bg-linear-to-r after:from-transparent after:to-dc-background-base-lower')}>
        {group ? (
          <Tooltip label="Edit Group" side="bottom">
            <button type="button" aria-label="Edit Group" className="group/edit dc-focus-ring flex h-8 shrink-0 cursor-pointer items-center gap-2 rounded-[8px] px-2 whitespace-nowrap hover:bg-dc-background-mod-subtle" onClick={() => onAction?.('name')}>
              {!avatar && group[0] && group[1] ? (
                <span className="relative mr-1 size-6">
                  <img className="absolute top-0 left-0 size-4 rounded-full object-cover" style={{ mask: 'radial-gradient(circle at 16px 16px, transparent 10.75px, #000 11.25px)' }} src={group[0].avatar} alt="" />
                  <img className="absolute right-0 bottom-0 size-4 rounded-full object-cover" src={group[1].avatar} alt="" />
                </span>
              ) : <Avatar src={avatar ?? groupDefault} size={20} className="mr-1" />}
              <span className="font-medium text-dc-text-strong">{name}</span>
              <Icon name="pencil" size={16} className="hidden group-hover/edit:block" />
            </button>
          </Tooltip>
        ) : avatar ? <Avatar src={avatar} size={20} status={status} mobile={mobile} className="mx-2" /> : <Icon name={icon} size={20} className={cn('mr-[9px] ml-[7px] shrink-0 text-dc-channel-icon', page && 'mr-1.5 ml-3.5')} />}
        {parentName && (
          <>
            <button type="button" className="dc-focus-ring shrink-0 cursor-pointer rounded-[4px] font-medium hover:text-dc-text-strong" onClick={() => onAction?.('parent')}>{parentName}</button>
            <Icon name="chevron-small-right" size={10} className="mx-2 shrink-0 text-dc-icon-muted" />
            {icon !== 'forum' && <Icon name={privateThread ? 'thread-lock' : 'thread'} size={20} className="mr-[9px] -ml-px shrink-0 text-dc-channel-icon" />}
          </>
        )}
        {!group && <h1 className="shrink-0 overflow-hidden font-medium whitespace-nowrap text-dc-text-strong">{onAction ? <button type="button" className="dc-focus-ring cursor-pointer rounded-[4px]" onClick={() => onAction('name')}>{title}</button> : title}</h1>}
        {avatar && !group && status !== 'offline' && activity && <div className="ml-2 flex min-w-0 flex-auto items-center gap-1 text-[14px]/[18px] font-medium text-dc-text"><span className="truncate">{activity}</span></div>}
        {onFollow && <div className="mr-2 shrink-0 px-2 py-1"><Button variant="secondary" size="sm" onClick={onFollow}>Follow</Button></div>}
        {topic && (
          <>
            <span className={DOT_CLASS} />
            <div className="ml-2 min-w-0 cursor-pointer" onClick={openTopic}>
              <Markdown type="topic" className="truncate text-[14px]/[18px] font-medium text-dc-text-muted *:truncate">{topic}</Markdown>
            </div>
          </>
        )}
        {controls && <><span className={DOT_CLASS} />{controls}</>}
      </div>
      {children && <div data-discord-channel-toolbar="" className="flex max-w-full min-w-0 items-center gap-2 pl-2">{children}</div>}
    </header>
  );
}

export interface ChannelHeaderButtonProps extends ComponentProps<'button'> {
  /** The icon of the button. */
  icon: IconName;
  /** The tooltip and accessible name. */
  label: string;
  /** The side of the button the tooltip is on. */
  side?: TooltipSide;
  /** Makes the icon bright, such as for a member list that is open. */
  selected?: boolean;
  /** Draws a blue dot on the corner, for something new. */
  unread?: boolean;
  /** A small red number on the corner, such as on the inbox. Zero draws nothing. */
  count?: number;
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
}

const COUNT_CUTOUT = 'radial-gradient(circle at 18px 18px, transparent 5.75px, #000 6.25px)';
const BADGE_CUTOUT = 'radial-gradient(circle at 15px 15px, transparent 4.75px, #000 5.25px)';

export function ChannelHeaderButton({ icon, label, side = 'bottom', selected, unread, count = 0, hovered, className, ...props }: ChannelHeaderButtonProps) {
  return (
    <Tooltip label={label} side={side}>
      <button
        type="button"
        aria-label={label}
        data-discord-hovered={hovered || undefined}
        className={cn(
          'dc-focus-ring relative flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] disabled:cursor-default disabled:opacity-60',
          selected ? 'text-dc-icon-strong' : props.disabled ? 'text-dc-channel-icon' : 'text-dc-icon-muted dc-hover:text-dc-icon-subtle',
          className,
        )}
        {...props}
      >
        <Icon name={icon} size={20} style={unread || count > 0 ? { mask: count > 0 ? COUNT_CUTOUT : BADGE_CUTOUT } : undefined} />
        {unread && <span className="absolute right-[7px] bottom-[7px] size-2 rounded-full bg-dc-background-brand" />}
        {count > 0 && <span className="absolute bottom-[3px] left-[19px] flex h-2.5 items-center justify-center rounded-[8px] bg-dc-background-feedback-notification text-[8px]/none font-semibold text-white" style={{ width: 6 + 4 * String(count).length }}>{count}</span>}
      </button>
    </Tooltip>
  );
}

export function ChannelHeaderSeparator() {
  return <span className="mx-1 h-6 w-px shrink-0 bg-dc-border-subtle" />;
}
