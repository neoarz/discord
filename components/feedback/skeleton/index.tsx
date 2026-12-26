import type { ComponentProps } from 'react';
import { cn } from '#utils';

export interface SkeletonProps extends ComponentProps<'span'> {
  /** The shape: a box with round corners, a circle, or a line of text that is 16 pixels tall. */
  type?: 'box' | 'circle' | 'line';
}

const TYPES = { box: 'rounded-[16px]', circle: 'rounded-full', line: 'h-4 rounded-full' } as const;

/** A gray shape where content will appear. Size it with `className`. */
export function Skeleton({ type = 'box', className, ...props }: SkeletonProps) {
  return <span aria-hidden className={cn('block bg-dc-background-base-lowest opacity-84 motion-safe:animate-[dc-skeleton_2s_ease-in-out_infinite_alternate]', TYPES[type], className)} {...props} />;
}

export function SkeletonText({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      className={cn('bg-[linear-gradient(90deg,var(--dc-text-subtle)_40%,var(--dc-text)_50%,var(--dc-text-subtle)_60%)] bg-size-[400%_100%] bg-clip-text bg-position-[100%_0] bg-no-repeat text-transparent motion-safe:animate-[dc-text-shimmer_2s_linear_infinite]', className)}
      {...props}
    />
  );
}
