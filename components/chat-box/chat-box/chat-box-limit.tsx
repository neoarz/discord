import { useId } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import { Tooltip } from '#components/tooltip';

export interface ChatBoxLimitProps {
  /** The characters left. Below zero the number is red, because the message is too long. */
  remaining: number;
  /** Shows the number. Turn it off to leave only the wheel, as in the middle of a long message. */
  showCount?: boolean;
  /** Offers longer messages with Nitro below the number. `icon` shows only a wheel, without the words. */
  showNitroOffer?: boolean | 'icon';
  /** The most characters you can write with Nitro. It puts a wheel before the number, until the message is too long. */
  nitroLimit?: number;
  /** Classes for the outside, such as its position in the box. */
  className?: string;
  /** Called by the offer of longer messages with Nitro. */
  onNitroClick?: () => void;
}

export function ChatBoxLimit({ remaining, showCount = true, showNitroOffer, nitroLimit, className, onNitroClick }: ChatBoxLimitProps) {
  const gradient = useId();
  return (
    <div className={cn('flex flex-col items-end text-[14px]/[18px]', className)}>
      <span className="flex h-6 items-center gap-1">
        {nitroLimit !== undefined && remaining >= 0 && (
          <Tooltip label={`Nitro is powering you with ${nitroLimit} characters per message!`}><Icon name="nitro-wheel" size={24} className="text-dc-interactive-text" /></Tooltip>
        )}
        {showCount && (
          <Tooltip label={hint(remaining)}>
            <span className={cn('font-semibold tabular-nums', remaining < 0 && 'text-dc-text-feedback-critical')}>{remaining}</span>
          </Tooltip>
        )}
      </span>
      {showNitroOffer === 'icon' && (
        <Tooltip label="Send longer messages with Discord Nitro!">
          <button type="button" aria-label="Send longer messages with Discord Nitro!" className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text" onClick={onNitroClick}><Icon name="nitro-wheel" size={18} /></button>
        </Tooltip>
      )}
      {showNitroOffer === true && (
        <div className="mt-2 flex max-w-full rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-highest px-2 py-1">
          <svg aria-hidden width="0" height="0" className="absolute">
            <linearGradient id={gradient}>
              <stop stopColor="var(--dc-premium-tier-2-purple-for-gradients)" />
              <stop offset="0.502368" stopColor="var(--dc-premium-tier-2-purple-for-gradients-2)" />
              <stop offset="1" stopColor="var(--dc-premium-tier-2-pink-for-gradients)" />
            </linearGradient>
          </svg>
          <Icon name="nitro-wheel" size={18} className="shrink-0" fill={`url(#${gradient})`} />
          <span className="ml-1">
            Send longer messages with <button type="button" className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline" onClick={onNitroClick}>Discord Nitro!</button>
          </span>
        </div>
      )}
    </div>
  );
}

function hint(remaining: number): string {
  if (remaining > 0) return `${remaining} characters remaining`;
  return remaining === 0 ? 'Message is at max length' : 'Message is too long';
}
