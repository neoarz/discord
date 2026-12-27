import { cn } from '#utils';
import { Icon } from '#components/icon';

export interface QuestRewardBonusProps {
  /** How many times more Orbs you get, such as 1.2. */
  value: number;
  /** You have Nitro, so the text is "1.2x" in place of "Unlock 1.2x". */
  nitro?: boolean;
  /** You get the bonus through Xbox Game Pass. The pill is blue and has no Nitro icon. */
  xboxGamePass?: boolean;
  /** More classes for the pill. */
  className?: string;
  /** Called by a click on it. */
  onClick?: () => void;
}

export function QuestRewardBonus({ value, nitro, xboxGamePass, className, onClick }: QuestRewardBonusProps) {
  const isXbox = xboxGamePass && !nitro;
  return (
    <button type="button" className={cn('dc-focus-ring shrink-0 cursor-pointer rounded-full font-dc text-[16px]/[16px]', className)} onClick={onClick}>
      <span className={cn('inline-flex h-[19px] items-center gap-1 rounded-full px-2 font-dc text-[12px]/[16px] font-semibold text-dc-text-overlay-light', isXbox ? 'bg-dc-background-brand' : 'bg-[linear-gradient(90deg,#8c138180_0,#612bb080_120%)] backdrop-blur-[12px] dc-light:bg-[linear-gradient(90deg,#8c138180_0,#612bb080_120%),linear-gradient(#121214,#121214)] dc-light:backdrop-blur-none')}>
        {!isXbox && <Icon name="nitro-wheel" size={16} />}
        {nitro || isXbox ? `${value}x` : `Unlock ${value}x`}
      </span>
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
