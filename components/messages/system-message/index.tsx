import type { ComponentProps, ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { SystemMessageIcon, type SystemMessageType } from './system-message-icon';

export type { SystemMessageType } from './system-message-icon';
export { SystemMessageWelcomeCard, type SystemMessageWelcomeCardProps } from './system-message-welcome';
export { SystemMessageAlertCard, SystemMessageAutomodLine, SystemMessageEnabledBy, type SystemMessageAlertCardProps, type SystemMessageAutomodLineProps, type SystemMessageAutomodResult, type SystemMessageEnabledByProps } from './system-message-automod';
export { SystemMessageGiftCard, type SystemMessageGiftCardProps } from './system-message-gift';
export { SystemMessageLink } from './system-message-link';
export { SystemMessageNitroCard, SystemMessageTrialCard, type SystemMessageNitroCardProps, type SystemMessageTrialAction, type SystemMessageTrialCardProps } from './system-message-nitro';
export { SystemMessagePollCard, type SystemMessagePollCardProps } from './system-message-poll';
export { SystemMessageThanksCard, type SystemMessageThanksCardProps } from './system-message-thanks';
export { SystemMessageVoiceInviteCard, type SystemMessageVoiceInviteCardProps } from './system-message-voice-invite';

export interface SystemMessageProps extends ComponentProps<'div'> {
  /** The icon at the left, chosen by what happened. It does not write the sentence. */
  type?: SystemMessageType;
  /** Uses the narrow gutter of compact messages. */
  compact?: boolean;
  /** The time after the sentence, such as `11:20 AM`. For `boost` it has its own line. */
  time?: string;
  /** The ThreadPreview of a thread that was started, with a line from the icon to it. */
  thread?: ReactNode;
  /** A card below the sentence, such as a SystemMessagePollCard. */
  card?: ReactNode;
}

const STAGE_TYPES: ReadonlySet<SystemMessageType> = new Set(['stage', 'stage-start', 'hand', 'speaker']);

export function SystemMessage({ type = 'join', compact, time, thread, card, className, children, ...props }: SystemMessageProps) {
  return (
    <div
      data-discord-system-message=""
      data-discord-group=""
      className={cn(
        'relative mt-[17px] min-h-[22px] rounded-r-[4px] py-1 pr-6 pl-[72px] font-(--dc-weight-body) text-dc-channels hover:bg-dc-message-background-hover',
        !thread && '[[data-discord-system-message]+&]:mt-0',
        compact && 'mt-px pl-20',
        STAGE_TYPES.has(type) && 'text-dc-text-strong',
        thread && 'after:absolute after:top-7 after:bottom-[29px] after:left-[35px] after:box-content after:w-8 after:rounded-bl-[8px] after:border-b-2 after:border-l-2 after:border-dc-spine *:data-discord-thread:mt-1',
        compact && thread && 'after:bottom-8 after:left-12 after:w-7 after:border-dc-border-subtle',
        className,
      )}
      {...props}
    >
      <div className="flex">
        <span className={cn('flex h-[1lh] shrink-0 items-center justify-center', compact ? '-ms-[4ch] me-4' : 'absolute left-0 w-[72px]')}><SystemMessageIcon type={type} /></span>
        <div className="min-w-0">
          {children}
          {time && <time className={cn('ml-1 font-medium', compact ? 'text-[11px]/[22px] text-dc-text-muted' : 'text-[12px]/[22px] text-dc-chat-text-muted', type === 'boost' ? 'block' : 'inline-block h-5')}>{time}</time>}
        </div>
      </div>
      {thread}
      {card}
    </div>
  );
}

export function SystemMessageAction({ className, children, ...props }: ComponentProps<'button'>) {
  return (
    <span className="ml-[3px]">
      —<button type="button" className={cn('dc-focus-ring ml-[3px] cursor-pointer rounded-[4px] font-(--dc-weight-link) text-dc-text-link hover:underline', className)} {...props}>{children}</button>
    </span>
  );
}

/** The button with a waving sticker under a line about a new member. Use it as `card`. */
export function SystemMessageWave({ sticker, onClick, children = 'Wave to say hi!' }: {
  /** The URL of the sticker that a click sends, such as one from `discord/assets/stickers`. */
  sticker: string;
  /** Called when it is clicked. */
  onClick?: () => void;
  /** The words of the button. */
  children?: string;
}) {
  return (
    <div className="mt-0.5">
      <Button variant="secondary" onClick={onClick}><span className="flex items-center gap-1"><img className="size-6 object-contain" src={sticker} alt="" />{children}</span></Button>
    </div>
  );
}
