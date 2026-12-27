import type { ComponentProps, ReactNode } from 'react';
import { type SystemMessageType } from './system-message-icon.js';
export type { SystemMessageType } from './system-message-icon.js';
export { SystemMessageWelcomeCard, type SystemMessageWelcomeCardProps } from './system-message-welcome.js';
export { SystemMessageAlertCard, SystemMessageAutomodLine, SystemMessageEnabledBy, type SystemMessageAlertCardProps, type SystemMessageAutomodLineProps, type SystemMessageAutomodResult, type SystemMessageEnabledByProps } from './system-message-automod.js';
export { SystemMessageGiftCard, type SystemMessageGiftCardProps } from './system-message-gift.js';
export { SystemMessageLink } from './system-message-link.js';
export { SystemMessageNitroCard, SystemMessageTrialCard, type SystemMessageNitroCardProps, type SystemMessageTrialAction, type SystemMessageTrialCardProps } from './system-message-nitro.js';
export { SystemMessagePollCard, type SystemMessagePollCardProps } from './system-message-poll.js';
export { SystemMessageThanksCard, type SystemMessageThanksCardProps } from './system-message-thanks.js';
export { SystemMessageVoiceInviteCard, type SystemMessageVoiceInviteCardProps } from './system-message-voice-invite.js';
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
export declare function SystemMessage({ type, compact, time, thread, card, className, children, ...props }: SystemMessageProps): import("react").JSX.Element;
export declare function SystemMessageAction({ className, children, ...props }: ComponentProps<'button'>): import("react").JSX.Element;
/** The button with a waving sticker under a line about a new member. Use it as `card`. */
export declare function SystemMessageWave({ sticker, onClick, children }: {
    /** The URL of the sticker that a click sends, such as one from `discord/assets/stickers`. */
    sticker: string;
    /** Called when it is clicked. */
    onClick?: () => void;
    /** The words of the button. */
    children?: string;
}): import("react").JSX.Element;
