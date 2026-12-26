import type { ComponentProps, ReactNode } from 'react';
import type { User } from '../avatar/index.js';
export interface ChatBoxBarProps extends ComponentProps<'div'> {
    /** Buttons at the end of the line, before the close button. */
    actions?: ReactNode;
    /** The accessible name of the close button. */
    closeLabel?: string;
    /** Called by the close button. The bar stays until you remove it. */
    onClose?: () => void;
    /** Makes the text a button, for example to change the time of a scheduled message. */
    onTextClick?: () => void;
}
export declare function ChatBoxBar({ actions, closeLabel, className, onClose, onTextClick, children, ...props }: ChatBoxBarProps): import("react").JSX.Element;
export interface ChatBoxReplyBarProps {
    /** Who you reply to. The name has the role color. */
    user: User;
    /** Shows the switch as ON or OFF: whether the reply notifies them. Leave it out to hide the switch, as in a direct message. */
    mention?: boolean;
    /** Called by the switch with the new value for `mention`. */
    onMentionChange?: (mention: boolean) => void;
    /** How many messages this chain of replies has. With it, a second line offers to start a thread. Discord shows it from 3 on. */
    chainLength?: number;
    /** Called by the button that cancels the reply. */
    onClose?: () => void;
    /** Called by the text. Discord goes to the message. */
    onOpen?: () => void;
    /** Called by the line that offers a thread. */
    onCreateThread?: () => void;
}
export declare function ChatBoxReplyBar({ user, mention, chainLength, onMentionChange, onClose, onOpen, onCreateThread }: ChatBoxReplyBarProps): import("react").JSX.Element;
export interface ChatBoxWelcomeBarProps {
    /** What a new member can do here, such as `Say hi in introductions`. */
    title: string;
    /** An emoji for the step. Without it there is a channel icon. */
    emoji?: ReactNode;
    /** `done` adds a green check. `next` is a button that names the step after this one. */
    state?: 'todo' | 'done' | 'next';
    /** The channel of the next step, without the number sign. Only for `next`. */
    channel?: string;
    /** Called when a `next` bar is clicked. */
    onOpen?: () => void;
}
/** Helps a new member through the first steps of a server. Pass it to `floatingBars`. */
export declare function ChatBoxWelcomeBar({ title, emoji, state, channel, onOpen }: ChatBoxWelcomeBarProps): import("react").JSX.Element;
export interface ChatBoxCloseButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
    /** The accessible name. It has no tooltip. */
    label: string;
}
export declare function ChatBoxCloseButton({ label, className, ...props }: ChatBoxCloseButtonProps): import("react").JSX.Element;
