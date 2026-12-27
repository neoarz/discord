import { useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '#utils';
import { EmojiButton } from '#components/emoji-button';
import { Icon } from '#components/icon';
import { ChatBoxLimit } from './chat-box-limit';

export {
  ChatBoxBar,
  ChatBoxCloseButton,
  ChatBoxReplyBar,
  ChatBoxWelcomeBar,
  type ChatBoxBarProps,
  type ChatBoxReplyBarProps,
  type ChatBoxWelcomeBarProps,
} from './chat-box-bars';
export { ChatBoxLimit, type ChatBoxLimitProps } from './chat-box-limit';
export {
  ChatBoxNotice,
  ChatBoxPlaceholder,
  ChatBoxRequestNotice,
  ChatBoxTimeoutCard,
  ChatBoxTimeoutNotice,
  type ChatBoxNoticeProps,
  type ChatBoxRequestNoticeProps,
  type ChatBoxTimeoutCardProps,
  type ChatBoxTimeoutNoticeProps,
} from './chat-box-notice';
export { ChatBoxStickers, type ChatBoxSticker, type ChatBoxStickersProps } from './chat-box-stickers';

const PICKERS = [
  { name: 'gift', label: 'Send a gift' },
  { name: 'gif', label: 'Open GIF picker' },
  { name: 'sticker', label: 'Open sticker picker' },
  { name: 'reaction' },
  { name: 'apps', label: 'Apps' },
] as const;

export type ChatBoxPicker = (typeof PICKERS)[number]['name'];

const BUTTON_CLASS = 'flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] transition-colors duration-200 hover:bg-dc-interactive-background-selected hover:text-dc-interactive-text-active aria-expanded:text-dc-interactive-text-active dc-focus-ring';
/** Each line starts at the right if its first letter is Arabic or Hebrew. */
const EDITOR_CLASS = 'min-w-0 flex-1 py-[17px] pr-2.5 font-(--dc-weight-body) [unicode-bidi:plaintext]';
/** Nitro has a wheel in every message longer than this. */
const LENGTH_WITHOUT_NITRO = 2000;
const LENGTH_WITH_NITRO = 4000;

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

export function ChatBox({ disabled, placeholder = disabled ? 'You do not have permission to send messages in this channel.' : 'Message #general', defaultValue = '', children, command, bars, floatingBars, attachments, voiceRecorder, openPicker, compact, showSendButton, nitro, maxLength = nitro ? LENGTH_WITH_NITRO : LENGTH_WITHOUT_NITRO, showNitroOffer, invalid, highlighted, className, onAttach, onNitroClick, onPick, onSubmit, onChange, onKeyDown, ...props }: ChatBoxProps) {
  const [text, setText] = useState(defaultValue);
  const remaining = maxLength - (disabled ? 0 : text.length);
  const isNearLimit = remaining <= maxLength / 10;
  const hasWheel = !disabled && nitro && text.length > LENGTH_WITHOUT_NITRO && remaining >= 0;
  const canSend = Boolean(text.trim() || children || attachments);
  const pickers = PICKERS.filter(({ name }) => command ? command.showEmoji && name === 'reaction' : !compact || (name !== 'gif' && name !== 'sticker'));

  function submitOnEnter(event: KeyboardEvent<HTMLTextAreaElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.key !== 'Enter' || event.nativeEvent.isComposing || event.currentTarget.readOnly) return;
    if (event.altKey) {
      event.preventDefault();
      // The only way to change a field that the browser can undo.
      document.execCommand('insertText', false, '\n');
      return;
    }
    if (!onSubmit || event.shiftKey) return;
    const { value, selectionStart } = event.currentTarget;
    if (isInCodeBlock(value.slice(0, selectionStart))) return;
    event.preventDefault();
    if (canSend) onSubmit();
  }

  return (
    <div className={cn('relative mx-2 mb-2 rounded-[8px] border border-dc-border-muted bg-dc-chat-background text-[16px]/[22px] font-normal text-dc-text transition-shadow duration-200 ease-[ease] focus-within:border-dc-border-subtle', invalid && 'not-hover:not-focus-within:shadow-[0_0_0_2px_var(--dc-text-feedback-critical)]', highlighted && 'not-focus-within:shadow-[0_0_0_4px_var(--dc-blue-345)]', className)}>
      {floatingBars}
      {bars && <div className={cn('border-b border-dc-border-subtle bg-dc-background-surface-higher *:not-last:border-b *:not-last:border-dc-border-subtle', !floatingBars && 'rounded-t-[8px]')}>{bars}</div>}
      <div className="max-h-[50vh] overflow-x-hidden overflow-y-auto rounded-[8px] [scrollbar-width:none]">
        {attachments}
        {voiceRecorder ? (
          <div className="pl-3">{voiceRecorder}</div>
        ) : (
          <div className={cn('flex items-start', disabled && 'cursor-not-allowed', (isNearLimit || hasWheel) && (showNitroOffer ? 'min-h-28' : 'min-h-22'))}>
            {!disabled && (command ? (
              <span className="sticky top-0 shrink-0 py-[15px] pr-3 pl-4 *:block *:size-6 [&>img]:rounded-full">{command.icon}</span>
            ) : (
              <span className="sticky top-0 flex h-14 w-[63px] shrink-0 items-center pl-[11px] text-dc-interactive-text">
                <button type="button" aria-label="More message options" aria-haspopup="menu" className={BUTTON_CLASS} onClick={onAttach}><Icon name="plus-large" size={20} /></button>
              </span>
            ))}
            {!disabled && children ? (
              <div className={cn(EDITOR_CLASS, 'whitespace-break-spaces wrap-break-word')}>{children}</div>
            ) : (
              <textarea
                aria-label={placeholder}
                rows={1}
                placeholder={placeholder}
                value={disabled ? '' : text}
                disabled={disabled}
                className={cn(EDITOR_CLASS, 'field-sizing-content resize-none overflow-hidden bg-transparent outline-none placeholder:truncate placeholder:text-dc-channel-text-area-placeholder placeholder:opacity-100 disabled:pointer-events-none', disabled && 'pl-[15px]')}
                onChange={(event) => {
                  setText(event.currentTarget.value);
                  onChange?.(event);
                }}
                onKeyDown={submitOnEnter}
                {...props}
              />
            )}
            {!disabled && (pickers.length > 0 || showSendButton) && (
              <span className="sticky top-0 flex h-14 shrink-0 items-center gap-2 pr-3 text-dc-interactive-text">
                {pickers.map((picker) => (picker.name === 'reaction' ? (
                  <EmojiButton key={picker.name} open={openPicker === picker.name} onClick={() => onPick?.(picker.name)} />
                ) : (
                  <button key={picker.name} type="button" aria-label={picker.label} aria-haspopup="dialog" aria-expanded={openPicker === picker.name} className={BUTTON_CLASS} onClick={() => onPick?.(picker.name)}>
                    <Icon name={picker.name} size={20} />
                  </button>
                )))}
                {showSendButton && (
                  <>
                    <span className="h-[22px] w-px bg-dc-border-normal" />
                    <ChatBoxSendButton disabled={!canSend} onClick={onSubmit} />
                  </>
                )}
              </span>
            )}
          </div>
        )}
      </div>
      {!disabled && !voiceRecorder && (isNearLimit || hasWheel) && <ChatBoxLimit remaining={remaining} showCount={isNearLimit} showNitroOffer={isNearLimit && showNitroOffer} nitroLimit={hasWheel ? maxLength : undefined} className="absolute right-3.5 bottom-2.5" onNitroClick={onNitroClick} />}
    </div>
  );
}

/** True after three backticks that are still open, where Enter starts a new line. */
function isInCodeBlock(textBefore: string): boolean {
  return textBefore.split('```').length % 2 === 0;
}

export interface ChatBoxSendButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** The accessible name. It has no tooltip. */
  label?: string;
}

const SEND_COLOR_CLASS =
  '[--dc-send-active:var(--dc-brand-500)] [--dc-send-hover:var(--dc-brand-430)] dc-light:[--dc-send-active:var(--dc-text-brand)] dc-light:[--dc-send-hover:var(--dc-text-brand)] dc-light:[--dc-send-icon-hover:var(--dc-interactive-text-active)]';

export function ChatBoxSendButton({ label = 'Send Message', className, ...props }: ChatBoxSendButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(SEND_COLOR_CLASS, 'group/send dc-focus-ring flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] text-dc-text-brand transition-colors duration-200 enabled:hover:bg-dc-interactive-background-selected enabled:hover:text-(--dc-send-hover) enabled:focus:text-(--dc-send-hover) enabled:active:text-(--dc-send-active) disabled:cursor-not-allowed disabled:text-dc-icon-muted disabled:opacity-50', className)}
      {...props}
    >
      <span className="p-0.5 group-enabled/send:hover:text-[var(--dc-send-icon-hover,currentcolor)]"><Icon name="send-message" size={20} /></span>
    </button>
  );
}
