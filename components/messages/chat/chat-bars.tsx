import { useId } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { Icon } from '#components/icon';
import { Spinner } from '#components/spinner';

export const HARD_SHADOW = 'shadow-[0_1px_0_#00000033,0_1.5px_0_#0000000a,0_2px_0_#0000000a] dc-light:shadow-[0_1px_0_#0000001f,0_1.5px_0_#0000000a,0_2px_0_#0000000a]';

export interface ChatUnreadBarProps {
  /** How many new messages there are. */
  messageCount: number;
  /** Writes the count as `50+`, for when Discord did not load all of them. */
  estimated?: boolean;
  /** When the first new message was sent, such as `8:12 PM on December 24, 2026`. */
  since: string;
  /** Called by the text, which goes to the first new message. */
  onJump?: () => void;
  /** Called by the Mark As Read button. */
  onRead?: () => void;
}

export function ChatUnreadBar({ messageCount, estimated, since, onJump, onRead }: ChatUnreadBarProps) {
  const description = useId();
  return (
    <div className={cn('absolute top-0 right-4 left-2 z-3 flex h-[34px] items-center rounded-b-[8px] border border-dc-border-subtle bg-dc-brand-500 px-4 text-[14px]/[18px] font-medium text-white active:pt-px active:shadow-none!', HARD_SHADOW)}>
      <button type="button" className="dc-focus-ring h-full min-w-0 flex-auto cursor-pointer truncate pr-3 pl-1 text-left" aria-label="Jump to last unread message" aria-describedby={description} onClick={onJump}><span id={description}>{messageCount}{estimated && '+'} new {messageCount === 1 && !estimated ? 'message' : 'messages'} since {since}</span></button>
      <div className="flex overflow-hidden">
        <button type="button" className="dc-focus-ring flex cursor-pointer items-center overflow-hidden rounded-[8px] px-2 py-1 font-semibold hover:bg-dc-control-secondary-background-hover" onClick={onRead}>
          <span className="truncate">Mark As Read</span>
          <Icon name="chat-check" size={16} className="relative -top-px ml-2 shrink-0" />
        </button>
      </div>
    </div>
  );
}

const BARS = {
  older: { text: 'You\'re Viewing Older Messages', action: 'Jump To Present' },
  reply: { text: 'You Are Viewing a Reply.', action: 'Jump To Original Message' },
  error: { text: 'Messages Failed To Load', action: 'Try Again' },
} as const;

export interface ChatBarProps {
  /** What the bar says. `older` jumps to the present, `reply` to the original message, and the red `error` tries again. */
  type?: keyof typeof BARS;
  /** Shows moving dots in place of the button. */
  loading?: boolean;
  /** Called by a click anywhere on the bar. */
  onAction?: () => void;
  /** Classes for the bar. */
  className?: string;
}

export function ChatBar({ type = 'older', loading, onAction, className }: ChatBarProps) {
  const { text, action } = BARS[type];
  const isError = type === 'error';
  return (
    <div
      onClick={(event) => {
        event.stopPropagation();
        if (!loading) onAction?.();
      }}
      className={cn(
        !loading && 'cursor-pointer',
        'absolute inset-x-0 bottom-7 z-2 mx-auto mb-2 flex min-h-11 w-max min-w-[284px] items-center rounded-[16px] border border-dc-border-normal bg-dc-background-surface-highest px-3 py-2 text-[14px]/[18px] font-medium text-dc-text shadow-dc-medium active:mb-[7px]',
        isError && 'bottom-21 border-dc-border-feedback-critical bg-dc-notice-background-critical px-2 py-1 text-dc-notice-text-critical active:-mb-px',
        className,
      )}
    >
      <span className="min-w-0 flex-1 truncate pr-3 pl-1">{text}</span>
      {loading && <Spinner type="pulsing-ellipsis" className={cn('mr-3', isError ? 'text-dc-notice-text-critical' : 'text-white')} />}
      {!loading && isError && <button type="button" className="dc-focus-ring cursor-pointer rounded-[8px] bg-dc-control-secondary-background px-2 py-1 font-semibold hover:bg-dc-control-secondary-background-hover">{action}</button>}
      {!loading && !isError && <Button variant="primary" size="sm">{action}</Button>}
    </div>
  );
}
