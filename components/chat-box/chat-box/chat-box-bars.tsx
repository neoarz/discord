import type { ComponentProps, ReactNode } from 'react';
import { cn } from '#utils';
import type { User } from '#components/avatar';
import { DisplayName } from '#components/display-name';
import { Icon } from '#components/icon';
import { Tooltip } from '#components/tooltip';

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

export function ChatBoxBar({ actions, closeLabel = 'Close', className, onClose, onTextClick, children, ...props }: ChatBoxBarProps) {
  const Text = onTextClick ? 'button' : 'div';
  return (
    <div className={cn('flex items-center pt-[3px] text-[14px]/[18px]', className)} {...props}>
      <div className="flex min-w-0 flex-1 pl-4">
        <Text type={onTextClick && 'button'} className={cn('truncate', onTextClick && 'dc-focus-ring cursor-pointer rounded-[4px] text-start')} onClick={onTextClick}>{children}</Text>
      </div>
      <div className="mr-1 flex shrink-0 items-center">
        {actions}
        <ChatBoxCloseButton label={closeLabel} onClick={onClose} />
      </div>
    </div>
  );
}

export interface ChatBoxReplyBarProps {
  /** Who you reply to. The name has the role color. */
  user: User;
  /** Shows the switch as ON or OFF: whether the reply notifies them. Leave it out to hide the switch, as in a direct message. */
  mention?: boolean;
  /** Called by the switch with the new value for `mention`. */
  onMentionChange?: (mention: boolean) => void;
  /** The number of replies including this one. From 3 on, a second line offers to start a thread. It counts up to 10. */
  chainLength?: number;
  /** Called by the button that cancels the reply. */
  onClose?: () => void;
  /** Called by the text. Discord goes to the message. */
  onOpen?: () => void;
  /** Called by the line that offers a thread. */
  onCreateThread?: () => void;
}

export function ChatBoxReplyBar({ user, mention, chainLength, onMentionChange, onClose, onOpen, onCreateThread }: ChatBoxReplyBarProps) {
  return (
    <div>
      <ChatBoxBar
        closeLabel="Cancel reply"
        actions={mention !== undefined && (
          <>
            <Tooltip label={`Click to ${mention ? 'disable' : 'enable'} pinging the original author.`}>
              <button
                type="button"
                role="switch"
                aria-label="Mention"
                aria-checked={mention}
                className={cn('dc-focus-ring flex cursor-pointer items-center gap-1 rounded-[4px] px-3 py-2 font-semibold', mention ? 'text-dc-text-link' : 'text-dc-text-muted')}
                onClick={() => onMentionChange?.(!mention)}
              >
                <Icon name="at" size={16} />
                {mention ? 'ON' : 'OFF'}
              </button>
            </Tooltip>
            <span className="h-5 w-px bg-dc-border-subtle" />
          </>
        )}
        onClose={onClose}
        onTextClick={onOpen}
      >
        Replying to <DisplayName roleColor={user.color} font={user.nameStyle?.font} className="text-dc-text [font-weight:600]">{user.name}</DisplayName>
      </ChatBoxBar>
      {chainLength !== undefined && chainLength >= 3 && (
        <button type="button" className="dc-focus-ring flex w-full cursor-pointer border-t border-dc-border-subtle py-[7px] text-start text-[14px]/[18px]" onClick={onCreateThread}>
          <span className="ml-4 truncate">Want to make it easier to follow this chain of {Math.min(10, chainLength)} replies?</span>
          <span className="mx-2 font-semibold whitespace-nowrap text-dc-text-link">Create Thread</span>
        </button>
      )}
    </div>
  );
}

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
export function ChatBoxWelcomeBar({ title, emoji, state = 'todo', channel = 'unknown-channel', onOpen }: ChatBoxWelcomeBarProps) {
  const isNext = state === 'next';
  const Bar = isNext ? 'button' : 'div';
  return (
    <Bar type={isNext ? 'button' : undefined} className={cn('flex w-full items-center rounded-t-[8px] bg-dc-background-base-lowest p-4 text-start', isNext && 'dc-focus-ring cursor-pointer')} onClick={isNext ? onOpen : undefined}>
      <span className="shrink-0">{emoji ?? <Icon name="text" size={20} className="box-content p-1 text-dc-channel-icon" />}</span>
      <span className="ml-2 flex min-w-0 grow flex-col">
        <span className="text-[16px]/[20px] font-semibold text-dc-text-strong">{isNext ? `Next: ${title}` : title}</span>
        <span className={cn('text-[10px]/[12px]', !isNext && 'text-dc-text-muted')}>{isNext ? `in ${channel}` : 'Send a message'}</span>
      </span>
      {state === 'done' && <Icon name="circle-check" size={20} className="shrink-0 text-dc-status-positive" />}
      {isNext && <span className="flex size-5 shrink-0 items-center justify-center rounded-[10px] bg-dc-brand-500 text-white"><Icon name="arrow-small-right" size={16} /></span>}
    </Bar>
  );
}

export interface ChatBoxCloseButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** The accessible name. It has no tooltip. */
  label: string;
}

export function ChatBoxCloseButton({ label, className, ...props }: ChatBoxCloseButtonProps) {
  return (
    <button type="button" aria-label={label} className={cn('dc-focus-ring shrink-0 cursor-pointer rounded-[4px] px-3 py-2 text-dc-interactive-text hover:text-dc-interactive-text-hover', className)} {...props}>
      <Icon name="circle-x" size={16} className="block" />
    </button>
  );
}
