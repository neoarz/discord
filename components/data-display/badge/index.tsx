import type { ComponentProps } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';

const RARITY_CLASS =
  "border border-transparent before:pointer-events-none before:absolute before:-inset-px before:rounded-[inherit] before:bg-[linear-gradient(-78deg,var(--dc-ring-start),var(--dc-ring-end))] before:p-px before:content-[''] before:[mask:linear-gradient(#fff_0_0)_content-box_exclude,linear-gradient(#fff_0_0)]";

const VARIANTS = {
  primary: 'bg-dc-badge-primary-background text-dc-badge-primary-text',
  secondary: 'bg-dc-badge-secondary-background text-dc-badge-secondary-text',
  success: 'bg-dc-badge-success-background text-dc-badge-success-text',
  warning: 'bg-dc-badge-warning-background text-dc-badge-warning-text',
  danger: 'bg-dc-badge-critical-background text-dc-badge-critical-text',
  notification: 'bg-dc-badge-notification-background text-dc-badge-notification-text',
  expressive: 'bg-dc-badge-expressive-background text-dc-badge-expressive-text',
  inverted: 'bg-dc-badge-inverted-background text-dc-badge-inverted-text',
  nitro: 'bg-linear-to-r/srgb from-dc-badge-premium-background-gradient-start via-dc-badge-premium-background-gradient-mid to-dc-badge-premium-background-gradient-end text-dc-badge-premium-text',
  common: 'border border-dc-badge-common-border bg-dc-badge-common-background text-dc-badge-common-text',
  rare: [RARITY_CLASS, 'bg-dc-badge-rare-background text-dc-badge-rare-text [--dc-ring-end:var(--dc-badge-rare-border-gradient-end)] [--dc-ring-start:var(--dc-badge-rare-border-gradient-start)]'],
  epic: [RARITY_CLASS, 'bg-dc-badge-epic-background text-dc-badge-epic-text [--dc-ring-end:var(--dc-badge-epic-border-gradient-end)] [--dc-ring-start:var(--dc-badge-epic-border-gradient-start)]'],
  mythic: [RARITY_CLASS, 'bg-dc-badge-mythic-background text-dc-badge-mythic-text [--dc-ring-end:var(--dc-badge-mythic-border-gradient-end)] [--dc-ring-start:var(--dc-badge-mythic-border-gradient-start)]'],
} as const;

export interface BadgeProps extends ComponentProps<'span'> {
  /** The color, chosen by what the word means. */
  variant?: keyof typeof VARIANTS;
  /** A 12 pixel icon before the text. */
  icon?: IconName;
}

export function Badge({ variant = 'secondary', icon, className, children, ...props }: BadgeProps) {
  return (
    <span className={cn('relative inline-flex max-w-full min-w-0 items-center gap-1 self-center rounded-full px-2 text-center font-dc text-[12px]/[16px] font-semibold uppercase', VARIANTS[variant], className)} {...props}>
      {icon && <Icon name={icon} size={12} className="shrink-0" />}
      <span className="truncate">{children}</span>
    </span>
  );
}
