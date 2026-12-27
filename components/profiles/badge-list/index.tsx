import type { ComponentProps } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import { NitroTooltipContent, type NitroTooltipContentProps } from '#components/nitro-tooltip';
import { Tooltip } from '#components/tooltip';

export interface BadgeListBadge {
  /** The title of the tooltip, such as "Early Supporter". Each badge in the list needs a different one. */
  readonly label: string;
  /** The text below the title in the tooltip, such as "Unlocked on Mar 3, 2024". */
  readonly description?: string;
  /** The small line above the title in the tooltip, such as the name of a badge whose level is the title. */
  readonly eyebrow?: string;
  /** The URL of the picture. Discord's own are in `discord/assets/badges`, such as `discord/assets/badges/nitro-gold`. */
  readonly image: string;
  /** Draws a mark for how rare the badge is in the tooltip. */
  readonly rarity?: NitroTooltipContentProps['rarity'];
  /** Draws a ring over the picture in the tooltip that fills up until you get the next badge. */
  readonly progress?: NitroTooltipContentProps['progress'];
}

export interface BadgeListProps extends Omit<ComponentProps<'div'>, 'children' | 'onSelect'> {
  /** The badges to draw, all of them. An empty list draws nothing, unless it is `editable`. */
  badges: readonly BadgeListBadge[];
  /** How many badges the person has in total. If that is more than in `badges`, a number such as "+3" is added. */
  count?: number;
  /** Draws the box around the badges. Discord leaves it out for apps. */
  framed?: boolean;
  /** For your own badges: a pencil appears while you point at them, and an empty list becomes a button. */
  editable?: boolean;
  /** Draws a dot on the corner, for a new badge of your own. */
  unread?: boolean;
  /** Draws it as if the pointer is over it. */
  hovered?: boolean;
  /** Called with the badge you click. In an `editable` list the click calls `onEdit` instead. */
  onSelect?: (badge: BadgeListBadge) => void;
  /** Called by the pencil, and by the button of an empty list. Needs `editable`. */
  onEdit?: () => void;
  /** Called by the number, such as "+3". With `editable` the number is not a button. */
  onViewAll?: () => void;
}

const ROW = 'my-px flex w-fit flex-wrap items-center gap-0.5 font-dc text-[14px]/[18px] text-dc-text';
const BOX = "relative isolate px-[3px] py-px before:absolute before:-inset-px before:-z-1 before:rounded-[8px] before:border before:border-dc-border-muted before:bg-dc-background-mod-subtle before:[transition:background-color_100ms_ease-in-out,right_150ms_ease-in-out] before:content-[''] dc-hover:before:bg-dc-background-mod-strong group-data-themed/profile:group-data-[discord-theme=light]/profile:before:bg-dc-opacity-white-24 group-data-themed/profile:group-data-[discord-theme=light]/profile:dc-hover:before:bg-dc-opacity-white-40";

const UNREAD_CUTOUT = 'before:mask-[radial-gradient(circle_at_calc(100%-3px)_3px,transparent_5px,#000_0)]';

const MORE = 'flex h-5 min-w-5 items-center justify-center px-0.5';

export function BadgeList({ badges, count = badges.length, framed = true, editable, unread, hovered, onSelect, onEdit, onViewAll, className, ...props }: BadgeListProps) {
  const hiddenCount = count - badges.length;
  const moreLabel = `${hiddenCount} more ${hiddenCount === 1 ? 'badge' : 'badges'}`;
  if (badges.length === 0 && !editable) return null;
  const dot = unread && <span className={cn('pointer-events-none absolute -top-px -right-px size-1.5 rounded-full bg-dc-badge-primary-background transition-[right] duration-150 ease-in-out', editable && badges.length > 0 && hiddenCount === 0 && 'group-dc-hover/badges:-right-4')} />;
  if (badges.length === 0) {
    return (
      <div className={cn(ROW, BOX, unread && UNREAD_CUTOUT, className)} {...props}>
        {dot}
        <button type="button" aria-label={unread ? 'Badges, new' : undefined} className="dc-focus-ring flex h-5 cursor-pointer items-center gap-0.5 rounded-[4px] px-0.5" onClick={onEdit}>
          <Icon name="plus-small" size={16} />
          Badges
        </button>
      </div>
    );
  }
  return (
    <div role="group" aria-label={unread ? 'User Badges, new' : 'User Badges'} data-discord-hovered={hovered || undefined} className={cn('group/badges', ROW, framed && BOX, editable && 'relative cursor-pointer', editable && hiddenCount === 0 && 'dc-hover:before:-right-4', unread && UNREAD_CUTOUT, className)} {...props}>
      {badges.map((badge) => (
        <Tooltip key={badge.label} label={<NitroTooltipContent title={badge.label} {...badge} />} delay={300} className="max-w-none p-0">
          <button type="button" aria-label={badge.label} onClick={() => (editable ? onEdit?.() : onSelect?.(badge))} className="dc-focus-ring size-5 cursor-pointer rounded-[4px] active:opacity-80">
            <img className="dc-picture size-5 object-cover before:rounded-full before:bg-dc-user-profile-border" src={badge.image} alt=" " />
          </button>
        </Tooltip>
      ))}
      {hiddenCount > 0 && editable && <span aria-label={moreLabel} className={cn(MORE, 'group-dc-hover/badges:opacity-0')}>+{hiddenCount}</span>}
      {hiddenCount > 0 && !editable && <button type="button" aria-label={moreLabel} className={cn(MORE, 'dc-focus-ring cursor-pointer rounded-[4px]')} onClick={onViewAll}>+{hiddenCount}</button>}
      {editable && (
        <Tooltip label="Customize your badges">
          <button type="button" aria-label="Customize your badges" className={cn('dc-focus-ring absolute top-1/2 flex size-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[4px] opacity-0 group-dc-hover/badges:opacity-100', hiddenCount > 0 ? 'right-[3px]' : '-right-4 transition-opacity duration-100 ease-in-out')} onClick={onEdit}>
            <Icon name="pencil" size={16} />
          </button>
        </Tooltip>
      )}
      {dot}
    </div>
  );
}
