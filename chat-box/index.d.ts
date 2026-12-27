import { type ComponentProps, type ReactNode } from 'react';
export { ChatBoxBar, ChatBoxCloseButton, ChatBoxReplyBar, ChatBoxWelcomeBar, type ChatBoxBarProps, type ChatBoxReplyBarProps, type ChatBoxWelcomeBarProps, } from './chat-box-bars.js';
export { ChatBoxLimit, type ChatBoxLimitProps } from './chat-box-limit.js';
export { ChatBoxNotice, ChatBoxPlaceholder, ChatBoxRequestNotice, ChatBoxTimeoutCard, ChatBoxTimeoutNotice, type ChatBoxNoticeProps, type ChatBoxRequestNoticeProps, type ChatBoxTimeoutCardProps, type ChatBoxTimeoutNoticeProps, } from './chat-box-notice.js';
export { ChatBoxStickers, type ChatBoxSticker, type ChatBoxStickersProps } from './chat-box-stickers.js';
declare const PICKERS: readonly [{
    readonly name: "gift";
    readonly label: "Send a gift";
}, {
    readonly name: "gif";
    readonly label: "Open GIF picker";
}, {
    readonly name: "sticker";
    readonly label: "Open sticker picker";
}, {
    readonly name: "reaction";
}, {
    readonly name: "apps";
    readonly label: "Apps";
}];
export type ChatBoxPicker = (typeof PICKERS)[number]['name'];
export interface ChatBoxProps extends Omit<ComponentProps<'textarea'>, 'value' | 'defaultValue' | 'children' | 'onSubmit'> {
    /** The text in the box at first. The box keeps what you type itself, so read it with `onChange`. */
    defaultValue?: string;
    /** Drawn in place of the text box, for mentions or a CommandForm. You cannot type in it. */
    children?: ReactNode;
    /** Hides the draft and buttons. Without a `placeholder`, the box says you do not have permission to send messages here. */
    disabled?: boolean;
    /** Replaces the plus and pickers while you fill in a CommandForm. */
    command?: {
        /** The app picture or built-in command icon, drawn at 24 pixels. */
        icon: ReactNode;
        /** Shows the emoji picker for an active option other than a file. */
        showEmoji?: boolean;
    };
    /** Lines joined to the top of the box: a ChatBoxReplyBar, a ChatBoxBar or a CommandFormBar. */
    bars?: ReactNode;
    /** A ChatBoxWelcomeBar, above the other bars and with a color of its own. */
    floatingBars?: ReactNode;
    /** A ChatBoxStickers or an UploadPreviewList with what you send, above the text. */
    attachments?: ReactNode;
    /** A VoiceRecorder, in place of the text and every button. */
    voiceRecorder?: ReactNode;
    /** The button that looks pressed. The box does not open a picker, so draw it yourself above the box. */
    openPicker?: ChatBoxPicker;
    /** Hides the GIF and sticker buttons, for a narrow box. */
    compact?: boolean;
    /** Adds a send button at the end. It is gray while there is nothing to send. */
    showSendButton?: boolean;
    /** The most characters in a message: 2000, or 4000 with `nitro`, unless you set it. The count shows from the last tenth, and you can still type past zero. */
    maxLength?: number;
    /** Offers longer messages with Nitro, together with the count. */
    showNitroOffer?: boolean;
    /** You have Nitro: 4000 characters, and a wheel once the text is longer than 2000. */
    nitro?: boolean;
    /** Draws a red edge until you point at the box or type in it. */
    invalid?: boolean;
    /** Draws a wide blue edge until you type in it, to lead someone here. */
    highlighted?: boolean;
    /** Called by the plus button at the start. */
    onAttach?: () => void;
    /** Called by the offer of longer messages with Nitro. */
    onNitroClick?: () => void;
    /** Called by the buttons at the end with `gift`, `gif`, `sticker`, `reaction` or `apps`. */
    onPick?: (picker: ChatBoxPicker) => void;
    /** Called by the send button and the Enter key when there is something to send. Without it, Enter starts a new line, as Shift+Enter and Alt+Enter always do. */
    onSubmit?: () => void;
}
export declare function ChatBox({ disabled, placeholder, defaultValue, children, command, bars, floatingBars, attachments, voiceRecorder, openPicker, compact, showSendButton, nitro, maxLength, showNitroOffer, invalid, highlighted, className, onAttach, onNitroClick, onPick, onSubmit, onChange, onKeyDown, ...props }: ChatBoxProps): import("react").JSX.Element;
export interface ChatBoxSendButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
    /** The accessible name. It has no tooltip. */
    label?: string;
}
export declare function ChatBoxSendButton({ label, className, ...props }: ChatBoxSendButtonProps): import("react").JSX.Element;
