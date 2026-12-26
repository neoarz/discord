import { useState, type ClipboardEvent, type ComponentProps, type KeyboardEvent, type PointerEvent } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';

export interface TagInputProps extends Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'type'> {
  /** The words in the box. Change them yourself in `onChange`. */
  value?: readonly string[];
  /** The words that are in the box at first, when you do not set `value`. */
  defaultValue?: readonly string[];
  /** The words that are marked red. They stay in the box until someone removes them. */
  invalidValues?: readonly string[];
  /** The most words. It shows a count in the corner, and leaves out words above it. */
  maxValues?: number;
  /** Called with all words when one is added or removed. */
  onChange?: (value: readonly string[]) => void;
}

const MIN_HEIGHT = 100;

export function TagInput({ value, defaultValue = [], invalidValues = [], maxValues, placeholder, disabled, onChange, className, ...props }: TagInputProps) {
  const [picked, setPicked] = useState(defaultValue);
  const [draft, setDraft] = useState('');
  const [height, setHeight] = useState(MIN_HEIGHT);
  const words = value ?? picked;
  const isLocked = disabled || props.readOnly;

  function change(next: readonly string[]) {
    setPicked(next);
    onChange?.(next);
  }

  function add(added: readonly string[]) {
    change([...words, ...added].slice(0, maxValues));
  }

  function addDraft() {
    if (!draft.trim()) return;
    add([draft]);
    setDraft('');
  }

  function handlePaste(event: ClipboardEvent) {
    const lines = event.clipboardData.getData('text').split(/[\n\t\r\f\v]/).map((line) => line.trim()).filter(Boolean);
    if (lines.length < 2 || isLocked) return;
    event.preventDefault();
    add(lines);
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (isLocked) return;
    if ((event.key === 'Enter' || event.key === 'Tab') && draft.trim()) addDraft();
    else if (event.key === 'Backspace' && draft === '') change(words.slice(0, -1));
    else return;
    event.preventDefault();
  }

  function resize({ currentTarget, clientY, pointerId, buttons, type }: PointerEvent<HTMLElement>) {
    if (buttons !== 1) return;
    if (type === 'pointerdown') currentTarget.setPointerCapture(pointerId);
    const top = currentTarget.parentElement?.getBoundingClientRect().top ?? 0;
    setHeight(Math.max(MIN_HEIGHT, clientY - top));
  }

  return (
    <div style={{ minHeight: height }} className={cn('relative block w-full cursor-text rounded-[4px] border border-dc-background-surface-high bg-dc-background-base-lowest p-2 font-dc-mono text-[12px]/[16px] text-dc-text has-focus-visible:outline-4 has-focus-visible:outline-dc-focus-ring has-disabled:cursor-not-allowed has-disabled:opacity-50', className)} onClick={({ currentTarget }) => currentTarget.querySelector('input')?.focus()}>
      <span className="flex flex-col items-start gap-1">
        {words.map((word, index) => (
          <span key={index} className={cn('flex max-w-[min(100%,524px)] items-center rounded-[8px] border-2', invalidValues.includes(word) ? 'border-dc-background-feedback-mod-critical bg-dc-background-surface-high text-dc-interactive-text-active' : 'border-transparent bg-dc-background-mod-subtle')}>
            <span className="truncate p-1"><span className={cn(invalidValues.includes(word) && 'bg-dc-background-feedback-mod-critical')}>{word}</span></span>
            <button type="button" aria-label="Remove" disabled={isLocked} className="flex shrink-0 cursor-pointer items-center self-stretch rounded-[4px] px-[3px] text-dc-text -outline-offset-2 outline-dc-border-focus focus-visible:outline-2" onClick={() => change(words.filter((_, other) => other !== index))}>
              <Icon name="x-small" size={12} />
            </button>
          </span>
        ))}
        <input
          value={draft}
          placeholder={words.length === 0 ? placeholder : undefined}
          disabled={disabled}
          className="w-full min-w-[100px] border-2 border-transparent bg-transparent p-[3px] outline-none placeholder:text-dc-input-placeholder-text placeholder:opacity-100"
          onChange={({ currentTarget }) => setDraft(currentTarget.value)}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          onBlur={addDraft}
          {...props}
        />
      </span>
      <span className="absolute inset-x-0 bottom-0 z-1 h-2 cursor-ns-resize touch-none" onPointerDown={resize} onPointerMove={resize} />
      {maxValues && <span className="absolute right-2 bottom-2 font-dc text-dc-text-muted">{`${words.length}/${maxValues}`}</span>}
    </div>
  );
}
