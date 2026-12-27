import { useState, type ComponentProps, type ReactNode, type UIEvent } from 'react';
import { cn } from '#utils';

export { ChatBar, ChatUnreadBar, type ChatBarProps, type ChatUnreadBarProps } from './chat-bars';
export { ChatSafetyBanner, type ChatSafetyBannerProps } from './chat-safety-banner';
export { ChatServerStart, type ChatServerStartProps, type ChatServerStep } from './chat-server-start';
export { ChatSkeleton, type ChatSkeletonProps } from './chat-skeleton';
export { ChatStart, type ChatStartProps } from './chat-start';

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
export function Chat({ header, bars, typingIndicator, chatBox, sidebar, className, children, ...props }: ChatProps) {
  const [isScrolledUp, setIsScrolledUp] = useState(false);
  return (
    <section className={cn('flex min-w-0 flex-col overflow-hidden bg-dc-background-base-lowest font-dc text-dc-text', className)} {...props}>
      {header}
      <div className="flex min-h-0 flex-1">
        <div className="flex min-w-0 flex-1 flex-col bg-dc-background-base-lower">
          <div className="relative z-0 flex min-h-0 flex-1">
            <ChatMessages onScroll={({ currentTarget }) => setIsScrolledUp(currentTarget.scrollTop < -1)}>{children}</ChatMessages>
            <div className={cn('pointer-events-none absolute right-4 bottom-0 left-0 z-1 h-4 bg-linear-to-b from-transparent to-dc-background-base-lower', typingIndicator && (isScrolledUp ? 'h-24 to-[72px]' : 'h-8 to-[8px]'))} />
            {bars}
          </div>
          {chatBox && (
            <div className="relative -mt-4 shrink-0">
              {typingIndicator && <div className="absolute inset-x-2 -top-6 z-1">{typingIndicator}</div>}
              {chatBox}
            </div>
          )}
        </div>
        {sidebar}
      </div>
    </section>
  );
}

/** `column-reverse` keeps the newest message in view without a script. */
function ChatMessages({ onScroll, children }: { onScroll: (event: UIEvent<HTMLDivElement>) => void; children: ReactNode }) {
  return (
    <div role="group" tabIndex={-1} onScroll={onScroll} className="dc-scrollbar not-hover:[&::-webkit-scrollbar-thumb]:bg-transparent [&::-webkit-scrollbar-track]:mb-9 flex min-w-0 flex-1 flex-col-reverse overflow-x-hidden overflow-y-auto outline-none">
      <div role="log" aria-label="Messages" className="pb-10 not-has-data-discord-group:pb-9">{children}</div>
    </div>
  );
}
