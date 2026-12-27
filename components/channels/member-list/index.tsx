import { useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react';
import { cn, moveFocus } from '#utils';
import { AppTag } from '#components/app-tag';
import { Avatar, type Status, type User } from '#components/avatar';
import { DisplayName } from '#components/display-name';
import { Icon, type IconName } from '#components/icon';
import { Nameplate, type NameplateProps } from '#components/nameplate';
import { Tooltip } from '#components/tooltip';

export function MemberList({ className, ...props }: ComponentProps<'aside'>) {
  return <aside className={cn('w-[265px] shrink-0 border-l border-dc-border-subtle bg-dc-background-base-lower pb-2.5 text-[16px]/[20px]', className)} onKeyDown={(event) => moveFocus(event, '[data-discord-member]')} {...props} />;
}

const numberFormat = new Intl.NumberFormat('en-US');

export interface MemberListGroupProps {
  /** The name of a role, or Online or Offline. */
  name: string;
  /** How many members the group has, after the name. It is not counted from the children. */
  count: number;
  /** The URL of the role icon, before the name. */
  image?: string;
  /** The MemberListItems of the group. */
  children: ReactNode;
}

export function MemberListGroup({ name, count, image, children }: MemberListGroupProps) {
  return (
    <section>
      <h3 className="flex pt-5 pr-1 pb-1 pl-4 text-[14px]/[18px] font-medium text-dc-channels">
        {image && <img className="mr-1 size-4 shrink-0 object-contain" src={image} alt="" />}
        <span className="truncate">{name}</span>
        <span className="shrink-0 whitespace-pre"> — {numberFormat.format(count)}</span>
      </h3>
      {children}
    </section>
  );
}

export interface MemberListItemProps {
  /** The picture and name. Its `color`, `nameStyle`, `app` and `decoration` are drawn too. */
  user: User;
  /** The dot on the picture. `offline` has no dot and fades the row until you point at it. */
  status?: Status;
  /** The line under the name: a custom status, a game or a voice channel. */
  activity?: ReactNode;
  /** A small green icon before the activity, such as `game-controller`. */
  activityIcon?: IconName;
  /** Use the name effect and owner label of a group conversation. */
  group?: boolean;
  /** Draws the crown of the owner. `lostPermission` hides it. */
  owner?: boolean;
  /** Draws the Boost gem. Its tooltip shows this date, such as `Mar 3, 2025`. */
  boostingSince?: string;
  /** Strikes through the name, for a member who cannot see the channel. This text is its tooltip. */
  lostPermission?: string;
  /** Draws three dots in the place of the status. It needs a `status` other than `offline`. */
  typing?: boolean;
  /** Draws a phone in place of the dot, for someone who is `online` there. */
  mobile?: boolean;
  /** A Nameplate behind the row. */
  nameplate?: Pick<NameplateProps, 'color' | 'image' | 'movingImage' | 'nameWidth'>;
  /** Draws the row as if the profile of the member is open. */
  selected?: boolean;
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
  /** Called by a click on the row, or by Enter or Space while it has the focus. */
  onClick?: () => void;
  /** Goes right after the name, such as a ServerTag. */
  children?: ReactNode;
}

export function MemberListItem({ user, status = 'online', activity, activityIcon, group, owner, boostingSince, lostPermission, typing, mobile, nameplate, selected, hovered, onClick, children }: MemberListItemProps) {
  const [over, setOver] = useState(false);
  const ownerLabel = group ? 'Group Owner' : 'Server Owner';
  const name = (
    <span className={cn('truncate font-medium', lostPermission && 'line-through')}>
      {group && user.nameStyle
        ? <DisplayName {...user.nameStyle} animated={over || hovered}>{user.name}</DisplayName>
        : <DisplayName roleColor={user.color} font={user.nameStyle?.font} glowing={over || hovered} className="text-inherit">{user.name}</DisplayName>}
    </span>
  );

  function openWithKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    onClick?.();
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={openWithKeyboard}
      onMouseEnter={() => setOver(true)}
      onMouseLeave={() => setOver(false)}
      data-discord-member=""
      data-discord-hovered={hovered || undefined}
      className={cn('group/member dc-focus-ring mx-2 cursor-pointer rounded-[8px] py-px -outline-offset-4', status === 'offline' && !selected && 'opacity-30 dc-hover:opacity-100')}
    >
      <div className={cn('relative isolate flex min-h-10 items-center rounded-[8px] px-2 py-1 text-dc-channels group-dc-hover/member:bg-dc-interactive-background-hover group-dc-hover/member:text-dc-interactive-text-hover group-active/member:text-dc-interactive-text-active group-active/member:bg-dc-interactive-background-active', nameplate && 'pr-8', selected && 'bg-dc-interactive-background-selected text-dc-interactive-text-active group-dc-hover/member:bg-dc-interactive-background-selected')}>
        {nameplate && <Nameplate {...nameplate} type="list" selected={selected} hovered={over || hovered} />}
        <Avatar aria-label={user.name} src={user.avatar} status={status === 'offline' ? undefined : status} typing={typing} mobile={mobile} decoration={user.decoration} movingDecoration={over || hovered || selected ? user.movingDecoration : undefined} showStatusTooltip className="mr-3" />
        <div className="min-w-0">
          <div className="flex items-center">
            {lostPermission ? <Tooltip label={lostPermission}>{name}</Tooltip> : name}
            {children && <span className="my-px ml-1 flex shrink-0">{children}</span>}
            {user.app && <AppTag verified={user.app === 'verified'} size="sm" />}
            {owner && !lostPermission && <Tooltip label={ownerLabel}><Icon name="crown" size={14} role="img" aria-hidden={undefined} aria-label={ownerLabel} className="ml-1 shrink-0 text-dc-text-feedback-warning" /></Tooltip>}
            {boostingSince && <Tooltip label={`Server boosting since ${boostingSince}`}><Icon name="boost-gem" size={14} role="img" aria-hidden={undefined} aria-label={`Server boosting since ${boostingSince}`} className="relative -top-px ml-[3px] shrink-0 text-dc-guild-boosting-pink" /></Tooltip>}
          </div>
          {activity && (
            <div className="-mt-0.5 flex items-center gap-1 text-[12px]/[16px] font-medium">
              {activityIcon && <Icon name={activityIcon} size={12} className="shrink-0 text-dc-avatar-status-online" />}
              <span className="truncate">{activity}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const PULSE_CLASS = 'animate-pulse [animation-delay:-1.5s] [animation-duration:3s] [animation-timing-function:ease-in-out]';
const SKELETON_WIDTHS = ['62%', '45%', '70%', '54%', '48%', '66%'];

export function MemberListSkeleton() {
  return (
    <div aria-hidden>
      <div className={cn(PULSE_CLASS, 'mt-5 mb-1 ml-4 h-3 w-2/5 rounded-[8px] bg-dc-background-base-low')} />
      {SKELETON_WIDTHS.map((width) => (
        <div key={width} className={cn(PULSE_CLASS, 'ml-2 flex h-11 items-center px-2 py-1')}>
          <span className="mr-2.5 size-8 shrink-0 rounded-full bg-dc-background-base-low" />
          <span className="h-3.5 rounded-[8px] bg-dc-background-base-low" style={{ width }} />
        </div>
      ))}
    </div>
  );
}
