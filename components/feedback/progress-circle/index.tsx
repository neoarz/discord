import type { ComponentProps } from 'react';
import { cn } from '#utils';

export interface ProgressCircleProps extends ComponentProps<'div'> {
  /** How much is done, from 0 to 100. At 0 only the track is drawn. */
  value: number;
  /** The width and height in pixels. */
  size?: number;
  /** The thickness of the ring, as a percentage of `size`. */
  strokeWidth?: number;
  /** Any CSS color for the part that is still empty. */
  trackColor?: string;
  /** Any CSS color for a round plate behind the ring, for use on top of a picture. The plate also blurs what is under it. */
  backgroundColor?: string;
  /** What is measured, such as "Watched". It is only read by screen readers. */
  label: string;
}

/** A ring that fills up. Children are drawn in its middle, and `text-dc-...` colors it. */
export function ProgressCircle({ value, size = 48, strokeWidth = 4, trackColor = 'var(--dc-background-mod-normal)', backgroundColor, label, className, style, children, ...props }: ProgressCircleProps) {
  const progress = Math.min(Math.max(value, 0), 100);
  const circle = { cx: 50, cy: 50, r: (100 - strokeWidth) / 2, strokeWidth, fill: 'none', strokeLinecap: 'round', pathLength: 100 } as const;
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={Math.round(progress)} className={cn('relative shrink-0 text-dc-progressbar-indicator-background', className)} style={{ width: size, height: size, ...style }} {...props}>
      {backgroundColor && <span className="absolute inset-0 rounded-full backdrop-blur-[2px]" style={{ backgroundColor }} />}
      <svg className="relative size-full -rotate-90" viewBox="0 0 100 100" aria-hidden>
        <circle {...circle} stroke={trackColor} />
        {progress > 0 && <circle {...circle} stroke="currentColor" strokeDasharray={100} strokeDashoffset={100 - progress} />}
      </svg>
      {children != null && children !== false && <div className="absolute top-1/2 left-1/2 z-2 flex -translate-1/2 items-center justify-center">{children}</div>}
    </div>
  );
}
