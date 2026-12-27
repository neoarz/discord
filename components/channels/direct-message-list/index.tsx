import { useState, type ComponentProps, type ReactNode } from 'react';
import groupDefault from '#assets/group-default.png';
import { cn, moveFocus } from '#utils';
import { AppTag } from '#components/app-tag';
import { DisplayName } from '#components/display-name';
import { Avatar, AvatarStatus, type Status, type User } from '#components/avatar';
import { Button } from '#components/button';
import { Icon, type IconName } from '#components/icon';
import { Nameplate, type NameplateProps } from '#components/nameplate';
import { NumberBadge } from '#components/number-badge';
import { ServerTag, type ServerTagDetails } from '#components/server-tag';
import { Tooltip } from '#components/tooltip';

const TARGET = '[data-discord-direct-message]';

/** Put a QuickSwitcherButton first, then links, a separator, the heading and the conversations. */
export function DirectMessageList({ className, ...props }: ComponentProps<'nav'>) {
  return (
    <nav
      aria-label="Direct Messages"
      className={cn('flex w-60 shrink-0 flex-col rounded-tl-[12px] border-t border-l border-dc-border-subtle bg-dc-background-base-lowest font-dc text-[16px]/[20px]', className)}
      onKeyDown={(event) => moveFocus(event, TARGET)}
      {...props}
    />
  );
}

export function DirectMessageListEmpty() {
  return (
    <svg aria-hidden width="184" height="428" viewBox="0 0 184 428" className="box-content fill-dc-background-base-low p-4">
      {Array.from({ length: 10 }, (_, index) => (
        <g key={index} transform={`translate(0 ${index * 44})`} opacity={(10 - index) / 10}>
          <rect x="40" y="6" width="144" height="20" rx="10" />
          <circle cx="16" cy="16" r="16" />
        </g>
      ))}
    </svg>
  );
}

const ROW_CLASS = 'group/row relative mx-2 py-px';
const TILE_CLASS = 'relative isolate flex w-full rounded-[8px] text-dc-text-muted group-dc-hover/row:bg-dc-interactive-background-hover group-dc-hover/row:text-dc-interactive-text-hover group-active/row:bg-dc-interactive-background-selected group-active/row:text-dc-text has-[[data-discord-direct-message]:focus-visible]:outline-4 has-[[data-discord-direct-message]:focus-visible]:outline-dc-focus-ring';
const SELECTED_CLASS = 'bg-dc-interactive-background-selected text-dc-text';
const TARGET_CLASS = 'flex min-w-0 flex-1 cursor-pointer items-center pl-2 text-left outline-none';

export interface DirectMessageListLinkProps extends ComponentProps<'button'> {
  /** Such as `friends`, `nitro-wheel`, `shop` or `quests`. */
  icon: IconName;
  /** The text beside the icon. */
  label: string;
  /** Draws the row as the open page. */
  selected?: boolean;
  /** A red number at the right, for friend or message requests that wait for you. Zero draws nothing. */
  count?: number;
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
}

/** Children go to the right, such as a Badge. */
export function DirectMessageListLink({ icon, label, selected, count = 0, hovered, children, className, ...props }: DirectMessageListLinkProps) {
  return (
    <div className={ROW_CLASS} data-discord-hovered={hovered || undefined}>
      <div className={cn(TILE_CLASS, selected && SELECTED_CLASS)}>
        <button type="button" data-discord-direct-message="" aria-current={selected && 'page'} className={cn(TARGET_CLASS, 'gap-2 py-2 pr-4', className)} {...props}>
          <Icon name={icon} size={20} className={cn('mr-1 shrink-0 text-dc-icon-muted group-active/row:text-dc-icon-strong', selected && 'text-dc-icon-strong')} />
          <span className="flex h-[22px] min-w-0 flex-1 items-center font-medium"><span className="truncate">{label}</span></span>
          {children}
          {count > 0 && <NumberBadge count={count} />}
        </button>
      </div>
    </div>
  );
}

export function DirectMessageListSeparator() {
  return <hr className="mx-2 mt-3 mb-3 border-t border-dc-border-subtle" />;
}

export interface DirectMessageListHeaderProps {
  /** The text of the heading. */
  children?: ReactNode;
  /** Called by the plus button, Create Message. */
  onCreate?: () => void;
  /** Called by the button with three dots, which is shown while you point at the heading. */
  onMore?: () => void;
}

const HEADER_BUTTON_CLASS = 'dc-focus-ring flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[4px] text-dc-icon-muted hover:text-dc-icon-subtle';

export function DirectMessageListHeader({ children = 'Direct Messages', onCreate, onMore }: DirectMessageListHeaderProps) {
  return (
    <h2 className="group/header flex h-7 items-center justify-between pr-3 pb-1 pl-4 text-[14px]/[18px] font-medium text-dc-channels hover:text-dc-interactive-text-hover">
      <span className="truncate">{children}</span>
      <span className="ml-2 flex shrink-0 gap-1">
        <Tooltip label="More">
          <button type="button" aria-label="More" className={cn(HEADER_BUTTON_CLASS, 'opacity-0 group-focus-within/header:opacity-100 group-hover/header:opacity-100')} onClick={onMore}>
            <Icon name="more-horizontal" size={16} />
          </button>
        </Tooltip>
        <Tooltip label="Create Message">
          <button type="button" aria-label="Create Message" className={HEADER_BUTTON_CLASS} onClick={onCreate}>
            <Icon name="plus-medium" size={16} />
          </button>
        </Tooltip>
      </span>
    </h2>
  );
}

const MARKS = {
  pinned: { icon: 'pin', label: 'Pinned' },
  ignored: { icon: 'eye-slash', label: 'Ignored' },
  blocked: { icon: 'deny', label: 'Blocked' },
} as const satisfies Record<string, { icon: IconName; label: string }>;

interface DirectMessageListRowProps {
  /** The line under the name: a custom status, an activity or the number of members. */
  subtext?: ReactNode;
  /** A small green icon before the subtext, such as `game-controller`. */
  activityIcon?: IconName;
  /** Draws the row as the open conversation. */
  selected?: boolean;
  /** Draws a small mark at the edge and makes the name bright. The name stays gray when the row is muted. */
  unread?: boolean;
  /** A red number at the right. Discord shows it in the server list instead, and only `unread` here. */
  mentionCount?: number;
  /** Dims the picture until you point at the row or select it. */
  muted?: boolean;
  /** A small icon at the right. `ignored` and `blocked` also dim the picture, as `muted` does. */
  mark?: keyof typeof MARKS;
  /** Draws three dots in the place of the status. */
  typing?: boolean;
  /** Draws it as if the pointer is over it, with the close button, for screenshots. */
  hovered?: boolean;
  /** Called by a click on the row, but not on the button at its right. */
  onClick?: () => void;
  /** Called by the cross that is shown while you point at the row. */
  onClose?: () => void;
}

export interface DirectMessageListItemProps extends DirectMessageListRowProps {
  /** The picture and name. Its `nameStyle` and `decoration` are drawn, but its `color` is not. */
  user: User;
  /** The dot on the picture. `official` hides it. */
  status?: Status;
  /** Draws a phone in place of the dot, for someone who is `online` there. */
  mobile?: boolean;
  /** For a message from Discord itself: draws the Official tag, and a subtext if you set none. */
  official?: boolean;
  /** Draws the App tag when `user` is an app. Discord leaves it out in this list. */
  showAppTag?: boolean;
  /** A ServerTag after the name. */
  serverTag?: ServerTagDetails;
  /** A Nameplate behind the row, shown while the row is selected or you point at it. */
  nameplate?: Pick<NameplateProps, 'color' | 'image' | 'movingImage' | 'nameWidth'>;
  /** Called by a Wave button, for a new friend. The button takes the place of the cross and is always shown. */
  onWave?: () => void;
}

export function DirectMessageListItem({ user, status = 'offline', mobile, official, showAppTag, subtext = official && 'Official Discord Message', ...props }: DirectMessageListItemProps) {
  return (
    <Row
      name={user.name}
      nameStyle={user.nameStyle}
      picture={(active) => <Avatar aria-label={user.name} src={user.avatar} status={official ? undefined : status} mobile={mobile} typing={props.typing} decoration={user.decoration} movingDecoration={active ? user.movingDecoration : undefined} showStatusTooltip />}
      tag={official ? <AppTag type="official" size="sm" /> : showAppTag && user.app && <AppTag verified={user.app === 'verified'} size="sm" />}
      closeLabel="Close DM"
      subtext={subtext}
      {...props}
    />
  );
}

export interface DirectMessageListGroupProps extends DirectMessageListRowProps {
  /** The name of the group, or the names of its people. */
  name: string;
  /** How many people are in the group, with you. It is the subtext if you set none. */
  memberCount: number;
  /** The URL of the picture of the group. Without one, the first two `users` are drawn, or a default group picture if there are fewer than two. */
  image?: string;
  /** The people whose pictures are drawn when there is no `image`. Only the first two are used. */
  users?: readonly User[];
  /** Draws the green dot, when somebody in the group is online. */
  status?: 'online';
}

function memberLabel(count: number): string {
  if (count === 0) return 'No Members';
  return `${count.toLocaleString('en-US')} ${count === 1 ? 'Member' : 'Members'}`;
}

export function DirectMessageListGroup({ name, memberCount, image, users = [], status, subtext = memberLabel(memberCount), ...props }: DirectMessageListGroupProps) {
  const [back, front] = users;
  return (
    <Row
      name={name}
      picture={!image && back && front ? <GroupAvatar back={back.avatar} front={front.avatar} status={props.typing ? 'online' : status} typing={props.typing} /> : <Avatar src={image ?? groupDefault} status={props.typing ? 'online' : status} typing={props.typing} />}
      closeLabel="Leave Group"
      subtext={subtext}
      {...props}
    />
  );
}

const STATUS_CUTOUT = 'radial-gradient(circle at 27px 27px, transparent 7.75px, #000 8.25px)';
const TYPING_CUTOUT = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill-rule='evenodd' d='M-32-32h96v96h-96zM19.5 19h16a8 8 0 0 1 0 16h-16a8 8 0 0 1 0-16z'/%3E%3C/svg%3E")`;
const FRONT_CUTOUT = 'radial-gradient(circle at 21.33px 21.33px, transparent 13.42px, #000 13.92px)';

function GroupAvatar({ back, front, status, typing }: { back: string; front: string; status?: 'online'; typing?: boolean }) {
  return (
    <span className="relative block size-8 shrink-0">
      <span className="block size-full" style={{ mask: status && (typing ? TYPING_CUTOUT : STATUS_CUTOUT) }}>
        <img className="absolute top-0 left-0 size-[21.33px] rounded-full object-cover" style={{ mask: FRONT_CUTOUT }} src={back} alt="" />
        <img className="absolute right-0 bottom-0 size-[21.33px] rounded-full object-cover" src={front} alt="" />
      </span>
      {status && <AvatarStatus status={status} typing={typing} size={10} className={cn('absolute bottom-0', typing ? '-right-[7.5px]' : 'right-0')} />}
    </span>
  );
}

interface RowProps extends DirectMessageListRowProps, Pick<DirectMessageListItemProps, 'serverTag' | 'nameplate' | 'onWave'> {
  name: string;
  nameStyle?: User['nameStyle'];
  picture: ReactNode | ((active: boolean) => ReactNode);
  tag?: ReactNode;
  closeLabel: string;
}

function Row({ name, nameStyle, picture, tag, serverTag, nameplate, closeLabel, subtext, activityIcon, selected, unread, mentionCount = 0, muted, mark, hovered, onClick, onClose, onWave }: RowProps) {
  const [over, setOver] = useState(false);
  const highlighted = selected || hovered || over;
  const plate = highlighted && nameplate;
  const isQuiet = muted || mark === 'ignored' || mark === 'blocked';
  const isDimmed = isQuiet && !selected && !hovered;
  return (
    <div className={ROW_CLASS} data-discord-hovered={hovered || undefined} onMouseEnter={() => setOver(true)} onMouseLeave={() => setOver(false)}>
      {unread && <span className={cn('absolute top-1/2 -left-2 h-2 w-1 -translate-y-1/2 rounded-r-[4px] bg-dc-interactive-text-active', isDimmed && 'opacity-30 group-hover/row:opacity-100')} />}
      <div className={cn(TILE_CLASS, unread && !isQuiet && 'text-dc-text-strong', selected && SELECTED_CLASS)}>
        {plate && <Nameplate {...plate} type="direct-message" selected={selected} hovered={over || hovered} />}
        <button type="button" data-discord-direct-message="" aria-current={selected && 'page'} className={cn(TARGET_CLASS, 'h-[42px] gap-3 overflow-hidden mask-r-from-[calc(100%-16px)] mask-r-to-100%')} onClick={onClick}>
          <span className={cn(isDimmed && 'opacity-30 group-hover/row:opacity-100')}>{typeof picture === 'function' ? picture(highlighted) : picture}</span>
          <span className="min-w-0 flex-1">
            <span className="flex items-center">
              <span className={cn('truncate font-medium', unread && !isQuiet && '[@media(-webkit-max-device-pixel-ratio:1.5)]:dc-light:font-semibold')}>
                {nameStyle ? <DisplayName font={nameStyle.font} effect={highlighted ? nameStyle.effect : undefined} colors={nameStyle.colors} animated={highlighted} className="text-inherit">{name}</DisplayName> : name}
                {serverTag && <ServerTag {...serverTag} muted={isDimmed} className={cn('ml-1', isDimmed && 'group-hover/row:opacity-100')} />}
              </span>
              {tag}
            </span>
            {subtext && (
              <span className="-mt-0.5 flex items-center gap-1 text-[12px]/[16px] font-medium">
                {activityIcon && <Icon name={activityIcon} size={12} className={cn('shrink-0 text-dc-avatar-status-online', isDimmed && 'opacity-30 group-hover/row:opacity-100')} />}
                <span className="truncate">{subtext}</span>
              </span>
            )}
          </span>
        </button>
        <span className={cn('flex shrink-0 items-center justify-end pl-1', plate && 'min-w-8')}>
          {mentionCount > 0 && <NumberBadge count={mentionCount} className="mr-2 group-focus-within/row:hidden group-dc-hover/row:hidden" />}
          {mark && <Icon name={MARKS[mark].icon} size={16} role="img" aria-hidden={undefined} aria-label={MARKS[mark].label} className="mr-2 box-content group-focus-within/row:hidden group-dc-hover/row:hidden" />}
          {onWave ? (
            <Tooltip label={`Wave to ${name}`}><Button variant={plate ? 'overlay-secondary' : 'secondary'} size="sm" className="mr-[5px]" onClick={onWave}>👋 Wave</Button></Tooltip>
          ) : (
            <button type="button" aria-label={closeLabel} className={cn('group/close dc-focus-ring mr-1 hidden size-6 cursor-pointer items-center justify-center rounded-[4px] group-focus-within/row:flex group-dc-hover/row:flex', !plate && 'opacity-70 hover:opacity-100 focus-visible:opacity-100')} onClick={onClose}>
              <span className={cn('rounded-full p-px', plate && 'bg-black/22 opacity-90 backdrop-blur-[4px] group-hover/close:bg-black/33 group-hover/close:backdrop-blur-[10px] dc-light:bg-white/22 dc-light:group-hover/close:bg-white/33')}><Icon name="x-small" size={16} className={cn(plate && 'text-white/90 dc-light:text-black/90')} /></span>
            </button>
          )}
        </span>
      </div>
    </div>
  );
}
