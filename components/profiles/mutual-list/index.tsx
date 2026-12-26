import type { ComponentProps, MouseEventHandler, ReactNode } from 'react';
import { cn } from '#utils';
import { Avatar, type Status, type User } from '#components/avatar';
import { AvatarPile } from '#components/avatar-pile';
import { Nameplate, type NameplateProps } from '#components/nameplate';
import { ServerBadge, type ServerBadgeProps } from '#components/server-badge';
import { ServerIcon, serverInitials } from '#components/server-icon';
import { ServerPile } from '#components/server-pile';
import { ServerTag, type ServerTagDetails } from '#components/server-tag';

export interface MutualListServer {
  /** The server name. Its initials are the picture when there is no `image`. */
  readonly name: string;
  /** The URL of the server icon. */
  readonly image?: string;
  /** The badge on the corner of the server icon. */
  readonly badge?: ServerBadgeProps['type'];
  /** The person's name in this server, below the server name. Set it when it is different. */
  readonly nickname?: string;
  /** The URL of the person's picture in this server, before `nickname`. Not drawn without a nickname. */
  readonly avatar?: string;
}

export function MutualList({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('grid grid-cols-[minmax(0,1fr)] font-dc', className)} {...props} />;
}

const ROW = 'group/row dc-focus-ring relative isolate my-px flex w-full cursor-pointer items-center rounded-[4px] p-1 text-left text-[16px]/[20px] font-medium text-dc-text dc-hover:bg-dc-user-profile-background-hover';

interface RowProps {
  /** Draws the row as if the pointer is over it. */
  hovered?: boolean;
  /** Called when the row is clicked. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

export interface MutualListFriendProps extends RowProps {
  /** The friend, with their picture and name. */
  user: User;
  /** The dot on the picture. */
  status?: Status;
  /** The small line under the name, usually an [Activity Line](/components/activity-line). */
  subtext?: ReactNode;
  /** The [Server Tag](/components/server-tag) after the name. */
  serverTag?: ServerTagDetails;
  /** The [Nameplate](/components/nameplate) behind the row, only drawn while you point at it. */
  nameplate?: Pick<NameplateProps, 'color' | 'image'>;
}

export function MutualListFriend({ user, status = 'online', subtext, serverTag, nameplate, hovered, onClick }: MutualListFriendProps) {
  return (
    <button type="button" data-discord-hovered={hovered || undefined} className={cn(ROW, nameplate && 'pr-8')} onClick={onClick}>
      {nameplate && <Nameplate {...nameplate} hovered className="hidden group-dc-hover/row:block" />}
      <Avatar src={user.avatar} size={40} status={status} className="mr-2.5" />
      <span className="min-w-0 flex-1">
        <span className="flex items-center">
          <span className="truncate">{user.name}</span>
          {serverTag && <ServerTag {...serverTag} className="mt-0 ml-1" />}
        </span>
        {subtext && <span className="block truncate text-[12px]/[16px]">{subtext}</span>}
      </span>
    </button>
  );
}

export interface MutualListServerItemProps extends RowProps {
  /** The server to draw, with the person's name in it. */
  server: MutualListServer;
}

const INITIALS_SIZES = [16, 16, 14, 14, 12, 10, 8] as const;

export function MutualListServerItem({ server: { name, image, badge, nickname, avatar }, hovered, onClick }: MutualListServerItemProps) {
  return (
    <button type="button" data-discord-hovered={hovered || undefined} className={ROW} onClick={onClick}>
      <span className="relative mr-2.5 shrink-0">
        <ServerIcon name={name} src={image} className={cn('rounded-[12px]', !image && 'bg-dc-brand-500 text-white')} style={{ clipPath: 'none', fontSize: INITIALS_SIZES[Math.min(serverInitials(name).length, 6)] }} />
        {badge && <ServerBadge type={badge} className="absolute -right-0.5 -bottom-0.5 origin-bottom-right scale-[0.875]" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate">{name}</span>
        {nickname && (
          <span className="flex items-center text-[12px]/[16px]">
            {avatar && <img className="mr-1 size-4 shrink-0 rounded-full object-cover" src={avatar} alt="" />}
            <span className="truncate">{nickname}</span>
          </span>
        )}
      </span>
    </button>
  );
}

export interface MutualListSkeletonProps {
  /** The number of rows. Discord draws one for each friend, or ten. */
  count?: number;
  /** Rows for servers, with a square in place of the circle. */
  type?: 'friend' | 'server';
}

export function MutualListSkeleton({ count = 10, type = 'friend' }: MutualListSkeletonProps) {
  return Array.from({ length: count }, (_, index) => (
    <div key={index} aria-hidden className="my-px ml-2 flex items-center gap-2.5 p-1 *:bg-dc-text *:opacity-8">
      <span className={cn('size-10 shrink-0', type === 'friend' ? 'rounded-full' : 'rounded-[16px]')} />
      <span className="mt-[3px] h-4 w-[135px] rounded-[8px]" />
    </div>
  ));
}

export interface MutualListEmptyProps {
  /** The first line, in the stronger color. */
  title: string;
  /** A smaller text below the title. */
  children?: ReactNode;
  /** Classes for the texts. */
  className?: string;
}

export function MutualListEmpty({ title, children, className }: MutualListEmptyProps) {
  return (
    <div className={cn('m-auto flex max-w-80 flex-col gap-2 py-4 text-center font-dc', className)}>
      <h3 className="text-[16px]/[20px] font-medium text-dc-text-strong">{title}</h3>
      {children && <p className="text-[14px]/[18px] text-dc-text">{children}</p>}
    </div>
  );
}

export interface MutualListSummaryProps {
  /** The friends in common. The first three are drawn as small pictures. */
  friends?: readonly User[];
  /** The number to write, when not everyone is in `friends`. */
  friendCount?: number;
  /** The servers in common. The first three icons are drawn, but only when there are no friends in common. */
  servers?: readonly MutualListServer[];
  /** The number to write, when not all are in `servers`. */
  serverCount?: number;
  /** Called by a click on one of the two parts. Discord opens the full profile at this list. */
  onSelect?: (list: 'friends' | 'servers') => void;
  /** Classes for the line. */
  className?: string;
}

export function mutualListLabel(count: number, noun: 'Friend' | 'Server'): string {
  if (count === 0) return `No Mutual ${noun}s`;
  return `${count} Mutual ${noun}${count === 1 ? '' : 's'}`;
}

export function MutualListSummary({ friends = [], friendCount = friends.length, servers = [], serverCount = servers.length, onSelect, className }: MutualListSummaryProps) {
  if (friendCount === 0 && serverCount === 0) return null;
  const hasBoth = friendCount > 0 && serverCount > 0;
  const link = 'group/link dc-focus-ring flex cursor-pointer items-center gap-1 rounded-[4px] py-1';
  return (
    <div className={cn('flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-dc text-dc-interactive-text', hasBoth ? 'text-[12px]/[16px]' : 'text-[14px]/[18px]', className)}>
      {friendCount > 0 && (
        <button type="button" className={link} onClick={() => onSelect?.('friends')}>
          <AvatarPile users={friends.slice(0, 3)} size={16} />
          <span className="group-hover/link:underline">{mutualListLabel(friendCount, 'Friend')}</span>
        </button>
      )}
      {hasBoth && <span className="size-1 rounded-full bg-dc-interactive-text" />}
      {serverCount > 0 && (
        <button type="button" className={link} onClick={() => onSelect?.('servers')}>
          {friendCount === 0 && servers.length > 0 && (
            <ServerPile servers={servers} size={16} showCount={false} showNames={false} />
          )}
          <span className="group-hover/link:underline">{mutualListLabel(serverCount, 'Server')}</span>
        </button>
      )}
    </div>
  );
}
