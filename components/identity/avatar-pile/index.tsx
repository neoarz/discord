import type { ComponentProps } from 'react';
import { cn } from '#utils';
import type { User } from '#components/avatar';
import { Icon } from '#components/icon';
import { Tooltip } from '#components/tooltip';
import compactMask from '#assets/voice-avatar-mask.svg';

const SIZES = {
  16: { overlap: 3, icon: 10, more: 'px-1 text-[10px]' },
  24: { overlap: 6, icon: 15, more: 'px-2 text-[12px]' },
  32: { overlap: 8, icon: 20, more: 'px-2 text-[12px]' },
  56: { overlap: 14, icon: 35, more: 'px-2 text-[24px]' },
} as const;

const CUTOUT = 'radial-gradient(circle at 120.8333% 50%, transparent calc(54.1667cqw - 0.25px), #000 calc(54.1667cqw + 0.25px))';

export interface AvatarPileProps extends Omit<ComponentProps<'div'>, 'children' | 'onSelect'> {
  /** The people, first to last. `empty` draws a free place, and `unknown` a gray person without a name. */
  users: readonly (User | 'empty' | 'unknown')[];
  /** How many people there are in total, when `users` holds only some of them. The last circle then shows how many are missing, or `10+` once the total reaches a `max` of 10. */
  count?: number;
  /** A quieter color for the number. More than 99 hidden people then read `>99` in place of `+99`. */
  countColor?: 'subtle' | 'muted';
  /** The most circles to draw, including the one with the number. Exactly this many `users` are all drawn, so with a higher `count` the number is one circle more. */
  max?: number;
  /** The Quick Switcher and Unread Bar use `compact`, with 4 pixels of overlap and a short bar for the number. */
  look?: 'default' | 'compact';
  /** Shows the name of each person in a tooltip. */
  showNames?: boolean;
  /** The width and height of each circle in pixels. */
  size?: keyof typeof SIZES;
  /** Draws the free places and the number darker, for a pile on top of a picture. */
  overlay?: boolean;
  /** Makes the pictures buttons. Called with the person you click. */
  onSelect?: (user: User) => void;
  /** Draws a speaker icon before the pictures, as for people in a voice channel. */
  showVoiceIcon?: boolean;
}

export function AvatarPile({ users, count, countColor, max = 10, look = 'default', showNames, size = 24, overlay, onSelect, showVoiceIcon, className, ...props }: AvatarPileProps) {
  const { overlap, icon, more: moreClass } = SIZES[size];
  const compact = look === 'compact';
  const shown = users.slice(0, Math.max(0, users.length === max ? max : max - 1));
  const overflow = users.length - shown.length;
  const more = countColor && overflow > 99 ? '>99' : moreLabel(users.length, shown.length, max, count);
  return (
    <div className={cn('flex items-center font-dc', className)} {...props}>
      {showVoiceIcon && <Icon name="voice-normal" size={20} className="mr-1.5 -ml-0.5 shrink-0 text-dc-text-muted" />}
      {shown.map((user, index) => {
        const isLast = index === shown.length - 1 && !more;
        const circle = 'flex aspect-square w-full items-center justify-center rounded-full';
        const mask = isLast ? undefined : compact ? `url("${compactMask}") 0 0 / 100% 100% no-repeat` : CUTOUT;
        const frame = {
          className: cn('@container-[size] flex items-center', isLast ? 'shrink-0' : 'min-w-0'),
          style: { width: size, height: size, marginRight: isLast ? 0 : compact ? -4 : -overlap },
        };
        if (user === 'empty') return <span key={index} {...frame}><span className={cn(circle, overlay ? 'bg-dc-background-scrim' : 'bg-dc-background-mod-muted')} style={{ mask }} /></span>;
        if (user === 'unknown') return <span key={index} {...frame}><span className={cn(circle, 'bg-black/52')} style={{ mask }}><Icon name="user" size={icon} /></span></span>;
        const picture = <img className="aspect-square w-full rounded-full" style={{ mask }} src={user.avatar} alt={user.name} />;
        return (
          <Tooltip key={user.name} label={showNames ? user.name : undefined}>
            {onSelect ? <button type="button" {...frame} className={cn(frame.className, 'dc-focus-ring cursor-pointer rounded-full')} onClick={() => onSelect(user)}>{picture}</button> : <span {...frame}>{picture}</span>}
          </Tooltip>
        );
      })}
      {more && (
        <span
          className={cn(
            'flex shrink-0 items-center justify-center rounded-full',
            compact ? 'relative h-5 bg-dc-primary-500 pr-2 pl-1.5 text-[12px]/[20px] font-bold text-dc-primary-300' : ['bg-dc-background-base-lowest leading-none font-semibold text-dc-text', countColor === 'subtle' && 'text-dc-text-subtle', countColor === 'muted' && 'text-dc-text-muted', overlay && 'bg-dc-background-scrim text-dc-text-overlay-light', moreClass],
          )}
          style={compact ? undefined : { height: size, minWidth: size }}
        >
          {more}
        </span>
      )}
    </div>
  );
}

function moreLabel(userCount: number, shownCount: number, max: number, count?: number): string | undefined {
  if (max <= 0) {
    const total = Math.max(userCount, count ?? 0);
    return total ? `+${Math.min(total, 99)}` : undefined;
  }
  if (count === undefined) return userCount > shownCount ? `+${Math.min(userCount - shownCount, 99)}` : undefined;
  if (count >= max) return `${max}+`;
  return count > userCount ? `+${count - userCount}` : undefined;
}
