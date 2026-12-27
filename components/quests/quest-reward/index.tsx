import { useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import orbsImage from '#assets/orbs.webp';

export { QuestRewardBonus, QuestRewardGlow, type QuestRewardBonusProps, type QuestRewardGlowProps } from './quest-reward-bonus';

const ORBS = orbsImage;

export interface QuestRewardProps {
  /** The URL of the picture, or `nitro` for the Nitro wheel. Without one, it draws orbs. */
  image?: string;
  /** The side of the square in pixels, or `100%` to fill a QuestProgress. */
  size?: number | '100%';
  /** What you see while you point at it: the words "Learn More", or an information icon. It also draws a thin line inside the edge. */
  learnMore?: 'text' | 'icon';
  /** Draws it as if the pointer is over it, for screenshots. It needs `learnMore`. */
  hovered?: boolean;
  /** More classes for the box around the picture. */
  className?: string;
  /** Makes the picture a button, and is called by a click on it. */
  onClick?: () => void;
}

export function QuestReward({ image, size = 64, learnMore, hovered, className, onClick }: QuestRewardProps) {
  const Root = onClick ? 'button' : 'span';
  return (
    <Root
      type={onClick && 'button'}
      onClick={onClick}
      data-discord-hovered={hovered || undefined}
      className={cn('group/reward relative block shrink-0 rounded-[4px] shadow-[6px_12px_32px_#0000003d]', learnMore && 'cursor-pointer overflow-hidden rounded-[8px]', className)}
      style={{ width: size, height: size }}
    >
      {image === 'nitro' ? (
        <NitroReward />
      ) : (
        <img className="size-full rounded-[inherit] object-cover" src={image ?? ORBS} alt="Quest reward" />
      )}
      {learnMore && (
        <>
          <span className="absolute inset-0 flex flex-col items-center justify-center rounded-[inherit] bg-black/50 text-center text-[12px]/[var(--dc-learn-more-leading,16px)] text-dc-text-overlay-light opacity-0 transition-opacity duration-125 group-focus-visible/reward:opacity-100 group-dc-hover/reward:opacity-100">
            {learnMore === 'text' ? <><span>Learn</span><span>More</span></> : <Icon name="circle-information" size={12} className="text-white" />}
          </span>
          <span className="pointer-events-none absolute inset-0 rounded-[inherit] border border-dc-opacity-white-16" />
        </>
      )}
    </Root>
  );
}

function NitroReward({ className }: { className?: string }) {
  return (
    <span role="img" aria-label="Quest reward" className={cn('flex size-full justify-center rounded-[inherit] bg-[linear-gradient(135deg,var(--dc-premium-tier-1-dark-blue-for-gradients)_20%,var(--dc-premium-perk-pink))]', className)}>
      <Icon name="nitro-wheel" className="mt-0.5 mr-[10%] h-auto w-[70%] text-white drop-shadow-[0_1px_2px_#0006]" />
    </span>
  );
}

export interface QuestRewardCardProps {
  /** The name of the quest, without the word Quest. */
  name: string;
  /** What you got, such as "700 Orbs". */
  reward: string;
  /** The day you got it, such as "12/20". */
  claimedAt: string;
  /** The URL of a picture of the reward, or `nitro` for the Nitro wheel. Without one, it draws orbs. */
  image?: string;
  /** The logo of the game over the picture, as text or a picture. */
  logo?: ReactNode;
  /** An Avatar that wears the decoration you got. The picture behind it is blurred. */
  avatar?: ReactNode;
  /** Draws it as if the pointer is over it, with its text shown, for screenshots. */
  hovered?: boolean;
  /** Classes for the card. */
  className?: string;
}

export function QuestRewardCard({ name, reward, claimedAt, image, logo, avatar, hovered, className }: QuestRewardCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const isOpen = hovered || isHovered;
  const pictureClass = cn('absolute inset-0 size-full transition-[filter,opacity] duration-200 ease-in-out', isOpen && 'opacity-80 blur-[8px]', avatar && 'blur-[30px]');
  return (
    <article
      tabIndex={0}
      className={cn('dc-focus-ring relative aspect-square w-full max-w-[330px] overflow-hidden rounded-[16px] font-dc', className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
      {image === 'nitro' ? (
        <NitroReward className={pictureClass} />
      ) : (
        <img className={cn(pictureClass, image ? 'object-cover' : 'bg-[linear-gradient(0deg,#15193c,#000_33%)] object-contain')} src={image ?? ORBS} alt="" />
      )}
      {avatar && (
        <div className="absolute inset-x-0 top-0 bottom-11 z-2 flex items-center justify-center">
          <div className={cn('origin-top transition-[scale] duration-200 ease-in-out', isOpen && 'scale-[.53]')}>{avatar}</div>
        </div>
      )}
      <div
        className={cn(
          'absolute inset-x-0 top-1/2 -bottom-1/2 bg-[linear-gradient(to_top,var(--dc-primary-660)_0,color-mix(in_srgb,var(--dc-primary-660)_50%,transparent)_50%,transparent_100%)] transition-[translate] duration-200 ease-in-out dc-light:bg-[linear-gradient(to_top,#000000b3_0,#00000080_50%,transparent_100%)]',
          isOpen && '-translate-y-20',
        )}
      />
      <div className={cn('absolute inset-x-0 bottom-0 grid grid-rows-[auto_0fr] px-4 pb-5 text-center text-pretty transition-[grid-template-rows] duration-200 ease-in-out', isOpen && 'grid-rows-[auto_1fr]')}>
        {logo && <div className="flex justify-center text-[20px]/[24px] font-bold text-white [&_:is(img,svg)]:max-h-[45px] [&_:is(img,svg)]:max-w-[140px]">{logo}</div>}
        <div className="flex min-w-0 flex-col items-center overflow-hidden">
          <h3 className="mb-1 pt-2 text-[16px]/[20px] font-semibold text-dc-text-overlay-light">{name} Quest</h3>
          <p className="text-[14px]/[18px] font-medium text-dc-text-muted dc-light:text-white/75">{reward} claimed on {claimedAt}</p>
        </div>
      </div>
    </article>
  );
}
