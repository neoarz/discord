import type { ComponentProps } from 'react';
import { cn } from '#utils';

export interface QuestProgressProps extends ComponentProps<'div'> {
  /** How much of the ring is green, from 0 to 100. */
  value: number;
  /** The width and height in pixels, with the ring. */
  size?: number;
  /** The width of the ring in pixels. */
  strokeWidth?: number;
  /** Draws a lighter track, and a green line with round ends that glows. */
  glow?: boolean;
  /** Covers the middle, such as "42%". Hidden once `value` is 100. */
  text?: string;
}

/** The green ring around the reward of a quest. A QuestReward goes into it. */
export function QuestProgress({ value, size = 42, strokeWidth = 4, glow, text, className, style, children, ...props }: QuestProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circle = { cx: size / 2, cy: size / 2, r: radius, strokeWidth, fill: 'none', pathLength: 100 } as const;
  const track = <circle {...circle} className={glow ? 'stroke-[#6c6f7c3d]' : 'stroke-dc-background-mod-strong'} />;
  return (
    <div
      role="progressbar"
      aria-label={`Quest progress: ${Math.round(value)}%`}
      aria-valuenow={Math.round(value)}
      className={cn('relative z-2 flex shrink-0 items-center justify-center', className)}
      style={{ width: size, height: size, padding: strokeWidth + 2, ...style }}
      {...props}
    >
      <div className="flex size-full items-center justify-center overflow-hidden rounded-full">{children}</div>
      {text && value < 100 && <span className="absolute flex items-center justify-center rounded-full bg-dc-background-base-lowest/75 font-dc text-[20px]/[24px] font-medium text-dc-text-strong" style={{ inset: strokeWidth }}>{text}</span>}
      <svg className="pointer-events-none absolute inset-0 -rotate-90 overflow-visible" viewBox={`0 0 ${size} ${size}`} aria-hidden>
        {!glow && track}
        {track}
        {value > 0 && (
          <circle
            {...circle}
            className={cn('stroke-dc-status-positive transition-[stroke-dashoffset] duration-350', glow && 'stroke-[#7bc270] filter-[drop-shadow(0_0_8.3px_#22ff8454)_drop-shadow(0_0_2.7px_#5dffa46b)]')}
            strokeLinecap={glow ? 'round' : undefined}
            strokeDasharray="100 100"
            strokeDashoffset={100 - Math.min(value, 100)}
          />
        )}
      </svg>
    </div>
  );
}
