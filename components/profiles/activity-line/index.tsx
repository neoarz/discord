import type { ComponentProps } from 'react';
import { cn } from '#utils';
import { Emoji } from '#components/emoji';
import { Icon, type IconName } from '#components/icon';
import { Tooltip } from '#components/tooltip';

const SIZES = {
  xs: { text: 'text-[12px]/[16px]', icon: 12, emoji: 'size-3.5', activity: 'min-w-3' },
  sm: { text: 'text-[14px]/[18px]', icon: 14, emoji: 'size-4', activity: 'min-w-3.5' },
} as const;

export interface ActivityLineProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** What the person is doing, such as "Minecraft". At size `xs` with a `text`, only its icon is drawn. */
  activity?: string;
  /** The green icon before the activity. Use `null` for an app, whose line has none. */
  activityIcon?: IconName | null;
  /** The tooltip of the activity, such as "Playing Minecraft". */
  activityTooltip?: string;
  /** How many activities there are in total. From two on, it adds a number such as "+1". */
  activityCount?: number;
  /** The status that the person wrote, after the activity. */
  text?: string;
  /** The emoji of the status, before `text`: a Unicode emoji or an image URL. */
  emoji?: string;
  /** Draws the Quests icon at the end of the line. */
  quest?: boolean;
  /** The text size: 12 or 14 pixels. */
  size?: keyof typeof SIZES;
}

export function ActivityLine({ activity, activityIcon = 'game-controller', activityTooltip, activityCount = 1, text, emoji, quest, size = 'xs', className, ...props }: ActivityLineProps) {
  const { text: textClass, icon, emoji: emojiClass, activity: activityClass } = SIZES[size];
  const isIconOnly = size === 'xs' && Boolean(text) && activityIcon !== null;
  return (
    <div className={cn('flex min-w-0 items-center gap-1 font-dc font-medium', textClass, className)} {...props}>
      {activity && (
        <Tooltip label={activityTooltip}><span className={cn('flex max-w-full items-center gap-1 overflow-hidden', activityCount > 1 ? 'shrink-0' : activityClass, isIconOnly && 'gap-px')}>
          {activityIcon && <Icon name={activityIcon} size={icon} className="shrink-0 text-dc-avatar-status-online" />}
          {!isIconOnly && <span className="truncate">{activity}</span>}
          {activityCount > 1 && <span className={cn('shrink-0', text && 'text-dc-status-positive')}>+{activityCount - 1}</span>}
        </span></Tooltip>
      )}
      {activity && (text || emoji) && <span aria-hidden className="shrink-0 font-normal">•</span>}
      {(text || emoji) && (
        <span className="flex min-w-0 items-center gap-1">
          {emoji && <Emoji value={emoji} className={cn('shrink-0', emojiClass)} />}
          {text && <span className="truncate">{text}</span>}
        </span>
      )}
      {quest && <Icon name="quests" size={14} className="shrink-0 text-dc-brand-345" />}
    </div>
  );
}
