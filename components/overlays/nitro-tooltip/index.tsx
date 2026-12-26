import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';
import { ProgressCircle } from '#components/progress-circle';
import { TooltipBubble, type TooltipBubbleProps } from '#components/tooltip';

const RING_CLASS =
  "before:pointer-events-none before:absolute before:-inset-px before:rounded-[inherit] before:p-px before:content-[''] before:[mask:linear-gradient(#fff_0_0)_content-box_exclude,linear-gradient(#fff_0_0)]";

const RARITIES = {
  rare: { icon: 'experimental-rare', label: 'Rare', className: 'bg-dc-badge-rare-background text-dc-badge-rare-text before:bg-[linear-gradient(-78deg,var(--dc-badge-rare-border-gradient-start),var(--dc-badge-rare-border-gradient-end))]' },
  epic: { icon: 'experimental-epic', label: 'Epic', className: 'bg-dc-badge-epic-background text-dc-badge-epic-text before:bg-[linear-gradient(-78deg,var(--dc-badge-epic-border-gradient-start),var(--dc-badge-epic-border-gradient-end))]' },
  mythic: { icon: 'experimental-mythic', label: 'Mythic', className: 'bg-dc-badge-mythic-background text-dc-badge-mythic-text before:bg-[linear-gradient(-78deg,var(--dc-badge-mythic-border-gradient-start),var(--dc-badge-mythic-border-gradient-end))]' },
} as const satisfies Record<string, { icon: IconName; label: string; className: string }>;

export interface NitroTooltipProgress {
  /** How full the ring is, from 0 to 100. */
  readonly value: number;
  /** A short text inside the ring, such as `5d`. */
  readonly text: string;
  /** Draws the ring in red in place of orange, when there is little time left. */
  readonly urgent?: boolean;
}

export interface NitroTooltipContentProps {
  /** The large line under the picture. It is drawn in capital letters. */
  title: string;
  /** The URL of the picture, drawn 64 pixels high. */
  image: string;
  /** Draws the picture 1.4 times as large, as Discord does for a badge that moves. It has no effect with `progress`. */
  animated?: boolean;
  /** Draws a ring over the corner of the picture that fills up until you get the badge. */
  progress?: NitroTooltipProgress;
  /** A small line above the title. */
  eyebrow?: string;
  /** A small line under the title. */
  description?: string;
  /** Draws a colored mark in the corner. Leave it out for common things. */
  rarity?: keyof typeof RARITIES;
  /** `nitro` slants the title, as for the Nitro badge. */
  variant?: 'default' | 'nitro';
}

export interface NitroTooltipProps extends NitroTooltipContentProps, Pick<TooltipBubbleProps, 'side' | 'className' | 'style'> {}

export function NitroTooltip({ side, className, style, ...content }: NitroTooltipProps) {
  return (
    <TooltipBubble side={side} style={style} className={cn('max-w-none p-0', className)}>
      <NitroTooltipContent {...content} />
    </TooltipBubble>
  );
}

export function NitroTooltipContent({ title, image, animated, progress, eyebrow, description, rarity, variant }: NitroTooltipContentProps) {
  const mark = rarity && RARITIES[rarity];
  return (
    <span className={cn('relative flex w-[200px] flex-col items-center px-3 text-center', description ? 'pb-4' : 'pb-6')}>
      {mark && (
        <span role="img" aria-label={mark.label} className={cn('absolute top-3 right-3 flex size-5 items-center justify-center rounded-[8px] border border-transparent', RING_CLASS, mark.className)}>
          <Icon name={mark.icon} size={12} />
        </span>
      )}
      <span className={cn('relative mt-4 block h-16', animated && !progress && 'scale-140')}>
        <img className="h-full" src={image} alt={title} />
        {progress && (
          <ProgressCircle
            value={progress.value}
            label={title}
            size={34}
            strokeWidth={7}
            trackColor={progress.urgent ? '#77101c' : '#bd4f005c'}
            className={cn('absolute right-[-6px] bottom-0 [--dc-plate:#000000b8] dc-light:[--dc-plate:#ffffffb8]', progress.urgent ? 'text-[#e0494d]' : 'text-[#bd4f00f5]')}
            backgroundColor="var(--dc-plate)"
          >
            <span className="text-[14px]/[18px] font-semibold text-dc-text-subtle">{progress.text}</span>
          </ProgressCircle>
        )}
      </span>
      <span className={cn('flex w-full flex-col gap-1 text-dc-text-subtle', eyebrow ? 'mt-3' : 'mt-4')}>
        {eyebrow && <span>{eyebrow}</span>}
        <span className={cn('w-full text-[16px]/[16px] font-black wrap-break-word text-dc-text-strong uppercase', variant === 'nitro' && 'italic')}>{title}</span>
        {description && <span>{description}</span>}
      </span>
    </span>
  );
}
