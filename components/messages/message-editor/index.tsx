import type { ComponentProps, KeyboardEvent } from 'react';
import { cn } from '#utils';
import { EmojiButton } from '#components/emoji-button';

export interface MessageEditorProps extends Omit<ComponentProps<'div'>, 'onSubmit' | 'defaultValue' | 'children'> {
  /** Focuses the text when the editor appears. Defaults to true. */
  autoFocus?: boolean;
  /** The text in the box at first, usually the current text of the message. */
  defaultValue?: string;
  /** Draws a red edge. It goes away while you point at the box or type in it. */
  error?: boolean;
  /** Called by Escape and by the cancel link. */
  onCancel?: () => void;
  /** Called with the new text by Enter and by the save link. Shift and Enter start a new line instead. */
  onSubmit?: (content: string) => void;
  /** The message still has a file, sticker or component after removing its text. */
  hasNonTextContent?: boolean;
  /** Called in place of `onSubmit` when the message has no text or other content left. */
  onDelete?: () => void;
  /** Called by the emoji button. Open an EmojiPicker there. */
  onEmojiClick?: () => void;
}

const LINK_CLASS = 'dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline';

/** Takes the place of the text while you edit a message. Pass it to `editor` of a Message. */
export function MessageEditor({ autoFocus = true, defaultValue = '', error, hasNonTextContent, onCancel, onSubmit, onDelete, onEmojiClick, className, ...props }: MessageEditorProps) {
  const submit = ({ value }: HTMLTextAreaElement) => (value.length === 0 && !hasNonTextContent ? onDelete?.() : onSubmit?.(value));

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Escape' && !event.shiftKey) {
      event.preventDefault();
      event.stopPropagation();
      onCancel?.();
    }
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    submit(event.currentTarget);
  }

  return (
    <div className={className} {...props}>
      <div className={cn('mt-2 -mr-0.5 rounded-[8px] border border-dc-border-muted bg-dc-chat-background text-[16px]/[22px] font-(--dc-weight-body) text-dc-text transition-shadow duration-200 ease-[ease] focus-within:border-dc-border-subtle', error && 'not-hover:not-focus-within:shadow-[0_0_0_2px_var(--dc-text-feedback-critical)]')}>
        <div className="flex max-h-[50vh] items-start overflow-y-auto pl-[15px] [scrollbar-width:none]">
          <textarea autoFocus={autoFocus} aria-label="Edit Message" dir="auto" rows={1} defaultValue={defaultValue} className="field-sizing-content min-w-0 flex-1 resize-none overflow-hidden bg-transparent py-[17px] pr-2.5 outline-none" onKeyDown={handleKeyDown} />
          <span className="sticky top-0 flex h-14 shrink-0 items-center pr-3">
            <EmojiButton onClick={onEmojiClick} />
          </span>
        </div>
      </div>
      <div className="py-[7px] text-[12px]/[12px] font-(--dc-weight-body) text-dc-text">
        escape to <button type="button" className={LINK_CLASS} onClick={onCancel}>cancel</button>
        {' • enter to '}
        <button
          type="button"
          className={LINK_CLASS}
          onClick={(event) => {
            const box = event.currentTarget.parentElement?.parentElement?.querySelector('textarea');
            if (box) submit(box);
          }}
        >
          save
        </button>
      </div>
    </div>
  );
}
