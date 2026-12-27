import type { ComponentProps } from 'react';
import { cn } from '#utils';
import type { User } from '#components/avatar';
import { AvatarPile } from '#components/avatar-pile';
import { Icon } from '#components/icon';

const TYPES = {
  mentions: 'bg-dc-background-feedback-notification text-dc-badge-primary-text',
  unread: 'text-dc-interactive-text',
  voice: 'bg-dc-notice-background-positive text-dc-notice-text-positive',
} as const;

export interface UnreadBarProps extends Omit<ComponentProps<'button'>, 'type' | 'children'> {
  /** What is out of sight: `unread` channels, `mentions` in red, or people in `voice` in green. */
  type?: keyof typeof TYPES;
  /** Puts it at the `top` or `bottom` edge. The arrow of `unread` points the same way. */
  side?: 'top' | 'bottom';
  /** The number of mentions, or of people in voice channels. `unread` does not show it. */
  count?: number;
  /** Small pictures of the people in voice channels, four at most. Only `voice` shows them. */
  users?: readonly User[];
}

/** Floats over its nearest `relative` parent. */
export function UnreadBar({ type = 'unread', side = 'top', count = 1, users = [], className, ...props }: UnreadBarProps) {
  const labels = { mentions: `${count.toLocaleString('en-US')} New ${count === 1 ? 'Mention' : 'Mentions'}`, unread: 'New Unreads', voice: `${count} in Voice` };
  const icons = { mentions: undefined, unread: side === 'top' ? 'chevron-small-up' : 'chevron-small-down', voice: 'voice-normal' } as const;
  const icon = icons[type];
  return (
    <div className={cn('pointer-events-none absolute inset-x-0 z-2 flex justify-center overflow-hidden', side === 'top' ? 'top-2 pb-9' : 'bottom-2 pt-4')}>
      <button
        type="button"
        className={cn('dc-focus-ring pointer-events-auto mb-2 flex cursor-pointer items-center rounded-[20px] border border-dc-border-normal bg-dc-background-surface-highest px-2 py-1 font-dc text-[12px]/[16px] font-semibold uppercase shadow-dc-high', TYPES[type], className)}
        {...props}
      >
        {icon && <Icon name={icon} size={14} className="mr-1" />}
        {labels[type]}
        {type === 'voice' && users.length > 0 && <AvatarPile look="compact" className="ml-1" size={16} max={4} users={users.slice(0, 4)} />}
      </button>
    </div>
  );
}
