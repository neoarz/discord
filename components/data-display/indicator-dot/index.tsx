import type { ComponentProps } from 'react';
import { cn } from '#utils';

const VARIANTS = {
  primary: 'bg-dc-badge-primary-background',
  notification: 'bg-dc-badge-notification-background',
  neutral: 'bg-dc-icon-strong',
  active: 'bg-dc-status-positive',
} as const;

const SIZES = { xs: 'size-1', sm: 'size-1.5', md: 'size-2', lg: 'size-2.5' } as const;

export interface IndicatorDotProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** The color: blue for something new, red for a notification, the color of the icons, or green for something that is active. */
  variant?: keyof typeof VARIANTS;
  /** Its width and height: 4, 6, 8 or 10 pixels. */
  size?: keyof typeof SIZES;
  /** Draws a ring in the color of the sidebar around it, so that it stands out from the icon under it. */
  cutout?: boolean;
}

/** Give it an `aria-label` when nothing beside it says the same. */
export function IndicatorDot({ variant = 'primary', size = 'md', cutout, className, ...props }: IndicatorDotProps) {
  const isNamed = props['aria-label'] !== undefined;
  return <span role={isNamed ? 'img' : undefined} aria-hidden={!isNamed} className={cn('inline-block shrink-0 rounded-full', VARIANTS[variant], SIZES[size], cutout && 'shadow-[0_0_0_2px_var(--dc-background-base-lower)]', className)} {...props} />;
}
