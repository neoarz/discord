import type { ComponentProps } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';

export interface NumberBadgeProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** The number. From 1000 on it is shortened to `1K+`, and it stops at `9K+`. A zero is drawn too. */
  count: number;
}

export function shorten(count: number): string {
  return count < 1000 ? `${count}` : `${Math.min(Math.floor(count / 1000), 9)}K+`;
}

function badgeWidth(count: number): number {
  if (count < 10) return 16;
  return count < 100 ? 22 : 30;
}

export function NumberBadge({ count, className, style, ...props }: NumberBadgeProps) {
  return (
    <span
      className={cn('flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-dc-badge-notification-background text-center font-dc text-[12px]/[16px] font-semibold text-white', className)}
      style={{ width: badgeWidth(count), ...style }}
      {...props}
    >
      {shorten(count)}
    </span>
  );
}

export interface NumberBadgeIconProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** The icon in the circle. */
  icon: IconName;
}

/** A red circle of the same size with an icon in place of the number. Change its color with a class, such as `bg-dc-status-positive-background`. */
export function NumberBadgeIcon({ icon, className, ...props }: NumberBadgeIconProps) {
  return (
    <span className={cn('flex size-4 shrink-0 items-center justify-center rounded-full bg-dc-badge-notification-background text-white', className)} {...props}>
      <Icon name={icon} size={12} />
    </span>
  );
}
