import type { ComponentProps } from 'react';
import { cn } from '#utils';

const VARIANTS = {
  primary: 'bg-dc-card-background text-dc-text',
  success: 'bg-dc-background-feedback-mod-positive text-dc-text-feedback-positive',
  warning: 'bg-dc-background-feedback-mod-warning text-dc-text-feedback-warning',
  danger: 'bg-dc-background-feedback-mod-critical text-dc-text-feedback-critical',
  brand: 'bg-dc-background-brand text-dc-text-overlay-dark',
  outline: 'text-dc-text',
} as const;

export interface CardProps extends ComponentProps<'div'> {
  /** The color of the box and its text. */
  variant?: keyof typeof VARIANTS;
}

export function Card({ variant = 'primary', className, ...props }: CardProps) {
  const isColored = variant !== 'primary' && variant !== 'outline';
  return <div className={cn('relative rounded-[8px] font-dc [&_a:hover]:underline', isColored ? '[&_a]:font-bold [&_a]:text-white' : '[&_a]:text-dc-text-link', VARIANTS[variant], className)} {...props} />;
}
