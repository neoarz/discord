import type { ReactNode } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';

export interface ChatStartProps {
  /** The large heading, such as `Welcome to #general!`, or the name of a person. */
  title: string;
  /** The icon in the circle, such as `text`, `text-lock` or `chat`. Not shown with an `avatar`. */
  icon?: IconName;
  /** The URL of a round picture of the person or group, in place of the icon. */
  avatar?: string;
  /** A smaller heading below the title, for the username of a person. */
  subtitle?: string;
  /** `thread` has a smaller icon on a stronger circle. `group` leaves more space before the actions. */
  type?: 'channel' | 'thread' | 'group';
  /** Buttons below the text, such as Edit Channel. */
  actions?: ReactNode;
  /** The sentence below the heading. */
  children?: ReactNode;
  /** Classes for the outer box. */
  className?: string;
}

export function ChatStart({ title, icon = 'text', avatar, subtitle, type = 'channel', actions, children, className }: ChatStartProps) {
  const isThread = type === 'thread';
  return (
    <div className={cn('m-4 flex flex-col font-dc text-[16px]/[20px] text-dc-text', className)}>
      {avatar ? (
        <img className="size-20 rounded-full object-cover" src={avatar} alt="" />
      ) : (
        <span className={cn('mt-4 flex size-17 items-center justify-center rounded-full bg-dc-background-mod-muted text-dc-icon-strong', isThread && 'size-16 bg-dc-background-mod-strong text-dc-icon-subtle')}>
          <Icon name={icon} size={isThread ? 32 : 42} />
        </span>
      )}
      <h3 className="my-2 text-[32px]/[40px] font-bold wrap-break-word text-dc-text-strong">{title}</h3>
      {subtitle && <h4 className="mb-5 text-[24px]/[32px] font-medium text-dc-text-strong">{subtitle}</h4>}
      {children && <div className={cn(!avatar && type === 'channel' && 'leading-[22px] font-(--dc-weight-body) whitespace-break-spaces wrap-break-word', isThread && 'mb-0.5')}>{children}</div>}
      {actions && <div className={cn('mt-3 flex flex-wrap items-center gap-2', type === 'group' ? 'mt-4' : avatar && 'mt-2')}>{actions}</div>}
    </div>
  );
}
