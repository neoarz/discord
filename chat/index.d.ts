import { type ComponentProps, type ReactNode } from 'react';
export { ChatBar, ChatUnreadBar, type ChatBarProps, type ChatUnreadBarProps } from './chat-bars.js';
export { ChatSafetyBanner, type ChatSafetyBannerProps } from './chat-safety-banner.js';
export { ChatServerStart, type ChatServerStartProps, type ChatServerStep } from './chat-server-start.js';
export { ChatSkeleton, type ChatSkeletonProps } from './chat-skeleton.js';
export { ChatStart, type ChatStartProps } from './chat-start.js';
export interface ChatProps extends ComponentProps<'section'> {
    /** The bar above everything, usually a ChannelHeader. */
    header?: ReactNode;
    /** A ChatUnreadBar, a ChatBar or both. They float over the messages, at the top and the bottom. */
    bars?: ReactNode;
    /** A TypingIndicator, just above the message box. Only drawn together with a `chatBox`. */
    typingIndicator?: ReactNode;
    /** The ChatBox below the messages. */
    chatBox?: ReactNode;
    /** A column at the right, usually a MemberList. */
    sidebar?: ReactNode;
}
/** Everything right of the channel list. Set its height with `className`. The messages start at the bottom. */
export declare function Chat({ header, bars, typingIndicator, chatBox, sidebar, className, children, ...props }: ChatProps): import("react").JSX.Element;
