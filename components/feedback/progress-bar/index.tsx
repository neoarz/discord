import type { ComponentProps } from 'react';
import { cn } from '#utils';

const SIZES = { xs: 'h-0.5 rounded-[2px]', sm: 'h-1 rounded-[3px]', md: 'h-1.5 rounded-[3px]', lg: 'h-2 rounded-[4px]' } as const;
const MOVING_CLASS = 'absolute inset-y-0 bg-dc-progressbar-indicator-background';

export interface ProgressBarProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** How much is done, from 0 to 100. */
  value?: number;
  /** Moves a bar across the track again and again, for when you do not know how long it takes. `value` is then ignored. */
  indeterminate?: boolean;
  /** Its height: 2, 4, 6 or 8 pixels. */
  size?: keyof typeof SIZES;
  /** Any CSS color for the filled part, or a gradient such as `linear-gradient(to right, #45366e, #9b59b6)`. */
  color?: string;
  /** Any CSS color for the part that is still empty. */
  trackColor?: string;
  /** What is in progress, such as "Uploading". It is only read by screen readers. */
  label: string;
}

export function ProgressBar({ value = 0, indeterminate, size = 'md', color, trackColor, label, className, style, ...props }: ProgressBarProps) {
  const progress = Math.min(Math.max(value, 0), 100);
  const percent = Math.round(progress);
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={indeterminate ? undefined : percent} aria-valuetext={indeterminate ? undefined : `${percent} percent complete`} aria-valuemin={0} aria-valuemax={100} className={cn('relative isolate w-full overflow-hidden bg-dc-progressbar-track-background', SIZES[size], className)} style={{ background: trackColor, ...style }} {...props}>
      {indeterminate ? (
        <>
          <div className={cn(MOVING_CLASS, 'animate-[dc-progress-first_2.1s_cubic-bezier(0.65,0.815,0.735,0.395)_infinite] rounded-[inherit]')} style={{ background: color }} />
          <div className={cn(MOVING_CLASS, 'animate-[dc-progress-second_2.1s_cubic-bezier(0.165,0.84,0.44,1)_1.15s_infinite_backwards] rounded-[inherit]')} style={{ background: color }} />
        </>
      ) : (
        <div className="size-full rounded-[inherit] bg-dc-progressbar-indicator-background transition-[translate] duration-200 ease-out" style={{ background: color, translate: `${progress - 100}%` }} />
      )}
    </div>
  );
}
