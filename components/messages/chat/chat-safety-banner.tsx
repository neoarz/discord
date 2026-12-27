import type { ReactNode } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import { HARD_SHADOW } from './chat-bars';
import safetyShieldImage from '#assets/safety-shield.svg';

export interface ChatSafetyBannerProps {
  /** The bold first line. */
  title: string;
  /** The URL of a 32 pixel picture at the left. Without it there is a shield. */
  image?: string;
  /** Buttons between the text and the close button, such as Safety Tips. */
  actions?: ReactNode;
  /** Called by the close button. The banner stays until you remove it. */
  onClose?: () => void;
  /** The warning below the title. */
  children: ReactNode;
  /** Classes for the banner. */
  className?: string;
}

/** A warning about the other person in a direct message. Put it after the ChannelHeader in `header` of a Chat. */
export function ChatSafetyBanner({ title, image = safetyShieldImage, actions, onClose, children, className }: ChatSafetyBannerProps) {
  return (
    <div role="status" className={cn('z-2 mx-4 mt-4 -mb-2 flex items-center gap-4 rounded-[6px] bg-dc-background-surface-high py-2 pr-3 pl-4 font-dc text-[14px]/[18px] text-dc-text-strong [@media(max-width:860px)]:basis-[min-content] [@media(max-width:860px)]:flex-wrap [@media(max-width:860px)]:p-4', HARD_SHADOW, className)}>
      <div className="flex min-w-0 flex-auto items-center gap-4 [@media(max-width:860px)]:basis-[min-content]">
        <img className="size-8 shrink-0 object-contain" src={image} alt="" />
        <div className="min-w-0">
          <h4 className="text-[16px]/[20px] font-semibold">{title}</h4>
          <p>{children}</p>
        </div>
      </div>
      {actions && <div className="flex items-center justify-end gap-2 [@media(max-width:860px)]:order-4 [@media(max-width:860px)]:w-full [@media(max-width:500px)]:grow">{actions}</div>}
      <button type="button" aria-label="Dismiss" className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text opacity-50 transition-opacity duration-200 hover:opacity-100 [@media(max-width:860px)]:ml-auto [@media(max-width:860px)]:self-start" onClick={onClose}>
        <Icon name="x-small" size={24} className="opacity-50 transition-opacity duration-200 hover:opacity-100" />
      </button>
    </div>
  );
}
