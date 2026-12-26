import { cn } from '#utils';
import { Icon } from '#components/icon';

export interface QuestRewardBonusProps {
  /** How many times more Orbs you get with Nitro, such as 1.2. */
  value: number;
  /** You have Nitro, so the text is "1.2x" in place of "Unlock 1.2x". */
  nitro?: boolean;
  /** More classes for the pill. */
  className?: string;
  /** Called by a click on it. */
  onClick?: () => void;
}

export function QuestRewardBonus({ value, nitro, className, onClick }: QuestRewardBonusProps) {
  return (
    <button
      type="button"
      className={cn('dc-focus-ring inline-flex h-[19px] shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[linear-gradient(90deg,#8c138180_0,#612bb080_120%)] px-2 font-dc text-[12px]/[16px] font-semibold text-white backdrop-blur-[12px] dc-light:bg-[linear-gradient(90deg,#8c138180_0,#612bb080_120%),linear-gradient(#121214,#121214)] dc-light:backdrop-blur-none', className)}
      onClick={onClick}
    >
      <Icon name="nitro-wheel" size={16} />
      {nitro ? `${value}x` : `Unlock ${value}x`}
    </button>
  );
}

export interface QuestRewardGlowProps {
  /** More classes for the light. */
  className?: string;
}

export function QuestRewardGlow({ className }: QuestRewardGlowProps) {
  return <span aria-hidden className={cn('pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-r from-(--dc-expressive-gradient-nitro-pink-start) to-(--dc-expressive-gradient-nitro-pink-end) mask-[linear-gradient(transparent,#000)] opacity-40 dc-light:opacity-25', className)} />;
}
