import { useEffect, useRef, useState, type ClipboardEvent, type ComponentProps, type KeyboardEvent, type PointerEvent, type ReactElement } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import { Tooltip } from '#components/tooltip';

export interface TagInputError {
  /** Why the word is invalid. */
  message: string;
  /** The first character to highlight, starting at zero. */
  offset?: number;
  /** How many characters to highlight. Without it, the rest of the word is marked. */
  length?: number;
}

export interface TagInputProps extends Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'type'> {
  /** The words in the box. Change them yourself in `onChange`. */
  value?: readonly string[];
  /** The words that are in the box at first, when you do not set `value`. */
  defaultValue?: readonly string[];
  /** The words that are marked red. They stay in the box until someone removes them. */
  invalidValues?: readonly string[];
  /** An error per word. The last word's error appears for five seconds. */
  errors?: Readonly<Record<string, TagInputError>>;
  /** The limit shown beside the count. Extra words stay in the box for validation. */
  maxValues?: number;
  /** Called with all words after an addition, edit or removal. */
  onChange?: (value: readonly string[]) => void;
}

const MIN_HEIGHT = 100;

interface Snapshot {
  words: readonly string[];
  draft: string;
  selected: readonly string[];
}

export function TagInput({ value, defaultValue = [], invalidValues = [], errors, maxValues, placeholder, disabled, onChange, onBlur, onKeyDown, onPaste, className, ...props }: TagInputProps) {
  const [state, setState] = useState<Snapshot>({ words: defaultValue, draft: '', selected: [] });
  const { draft, selected } = state;
  const words = value ?? state.words;
  const [height, setHeight] = useState(MIN_HEIGHT);
  const [editing, setEditing] = useState<number>();
  const box = useRef<HTMLDivElement>(null);
  const undo = useRef<Snapshot[]>([]);
  const redo = useRef<Snapshot[]>([]);
  const isLocked = disabled || props.readOnly;
  const filled = words.some((word) => !word.trim()) ? words.filter((word) => word.trim()) : words;

  function focus() {
    box.current?.querySelector<HTMLInputElement>('[data-tag-draft]')?.focus();
  }

  function apply(next: Snapshot) {
    setState(next);
    if (next.words !== words) onChange?.(next.words);
  }

  function change(next: readonly string[], text = draft, selection: readonly string[] = []) {
    undo.current.push({ words, draft, selected });
    redo.current = [];
    apply({ words: next, draft: text, selected: selection });
  }

  function restore(back: boolean) {
    const previous = (back ? undo : redo).current.pop();
    if (!previous) return;
    (back ? redo : undo).current.push({ words, draft, selected });
    apply(previous);
    focus();
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    onPaste?.(event);
    if (event.defaultPrevented || isLocked) return;
    const lines = event.clipboardData.getData('text').replaceAll('\x10', '\n').split(/[\n\t\r\f\v]/).map((line) => line.trim()).filter(Boolean);
    if (lines.length < 2) return;
    event.preventDefault();
    event.stopPropagation();
    change([...words, ...lines]);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event);
    if (isLocked || event.defaultPrevented || event.nativeEvent.isComposing) return;
    const mod = event.metaKey || event.ctrlKey;
    const { key, currentTarget } = event;
    if (mod && (key === 'z' || key === 'y')) restore(key === 'z');
    else if (mod && key === 'a' && words.length && (!draft.trim() || currentTarget.selectionStart !== currentTarget.selectionEnd)) {
      change(words, draft, words);
    } else if (key === 'Escape' && selected.length) change(words);
    else if ((key === 'Enter' || key === 'Tab') && draft.trim()) change([...words, draft], '');
    else if (key === 'Backspace' && selected.length) change(words.filter((word) => !selected.includes(word)));
    else if (key === 'Backspace' && !draft.trim() && words.length) change(words.slice(0, -1), words.at(-1));
    else return;
    event.preventDefault();
    event.stopPropagation();
  }

  function resize({ currentTarget, clientY, pointerId, buttons, type }: PointerEvent<HTMLElement>) {
    if (buttons !== 1) return;
    if (type === 'pointerdown') currentTarget.setPointerCapture(pointerId);
    const top = currentTarget.parentElement?.getBoundingClientRect().top ?? 0;
    setHeight(Math.max(MIN_HEIGHT, clientY - top));
  }

  return (
    <div ref={box} style={{ minHeight: height }} className={cn('relative block w-full cursor-text rounded-[4px] border border-dc-background-surface-high bg-dc-background-base-lowest p-2 font-dc-mono text-[12px]/[16px] text-dc-text has-disabled:cursor-not-allowed has-disabled:opacity-50', className)} onClick={() => { if (selected.length) change(words); focus(); }}>
      <span className="flex flex-col items-start gap-1">
        {words.map((word, index) => (
          <TagWord
            key={index}
            word={word}
            disabled={disabled}
            readOnly={props.readOnly}
            selected={selected.includes(word)}
            editing={index === editing}
            invalid={invalidValues.includes(word)}
            error={errors?.[word]}
            showError={editing === undefined && index === words.length - 1}
            onSelect={() => {
              focus();
              change(filled, draft, selected.includes(word) ? selected.filter((other) => other !== word) : [...selected, word]);
            }}
            onStart={() => {
              setEditing(index);
              if (selected.length) change(words);
            }}
            onEdit={(next) => change(words.map((other, i) => i === index ? next : other))}
            onFinish={() => {
              setEditing(undefined);
              if (filled !== words) change(filled);
            }}
            onRemove={() => {
              focus();
              change(words.filter((other, i) => i !== index && other.trim()));
            }}
            focus={focus}
          />
        ))}
        <input
          data-tag-draft
          value={draft}
          placeholder={words.length === 0 ? placeholder : undefined}
          disabled={disabled}
          className={cn('w-full min-w-[100px] border-2 border-transparent bg-transparent p-[3px] outline-none placeholder:text-dc-input-placeholder-text placeholder:opacity-100', editing !== undefined && 'opacity-0')}
          onChange={({ currentTarget }) => change(words, currentTarget.value)}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          onBlur={(event) => {
            onBlur?.(event);
            if (!isLocked && draft.trim()) change([...words, draft], '');
          }}
          {...props}
        />
      </span>
      <span className="absolute inset-x-0 bottom-0 z-1 h-2 cursor-ns-resize touch-none" onPointerDown={resize} onPointerMove={resize} />
      {maxValues !== undefined && <span className="absolute right-[7px] bottom-[7px] font-dc text-dc-text-muted">{`${words.length}/${maxValues}`}</span>}
    </div>
  );
}

interface TagWordProps {
  word: string;
  disabled?: boolean;
  readOnly?: boolean;
  selected: boolean;
  editing: boolean;
  invalid: boolean;
  error?: TagInputError;
  showError: boolean;
  onSelect: () => void;
  onStart: () => void;
  onEdit: (next: string) => void;
  onFinish: () => void;
  onRemove: () => void;
  focus: () => void;
}

function TagWord({ word, disabled, readOnly, selected, editing, invalid, error, showError, onSelect, onStart, onEdit, onFinish, onRemove, focus }: TagWordProps) {
  const [hovered, setHovered] = useState(false);
  const [expired, setExpired] = useState(false);
  const locked = disabled || readOnly;
  const marked = !editing && (error || invalid);
  const offset = error?.offset ?? 0;
  const end = offset + (error?.length ?? word.length);
  const isLong = end > 70;

  useEffect(() => {
    if (!showError || !error?.message) return;
    const timer = setTimeout(() => setExpired(true), 5000);
    return () => clearTimeout(timer);
  }, [showError, error?.message, word]);

  const part = <span className={cn(marked ? 'bg-dc-background-feedback-mod-critical' : selected && 'bg-dc-interactive-background-selected')}>{word.slice(offset, end)}</span>;
  const label = error && (isLong ? <>{error.message} <span className="bg-dc-background-feedback-mod-critical p-0.5 font-dc-mono text-[11px]">{word.slice(offset, end)}</span></> : error.message);
  const explain = (target: ReactElement) => <Tooltip ariaHidden side={isLong ? 'left' : 'top'} open={editing || hovered || (showError && !expired)} label={label}>{target}</Tooltip>;
  const text = (
    <span className={cn('pointer-events-none block truncate', editing && 'opacity-0', (selected || marked) && 'text-dc-interactive-text-active')}>
      {word.slice(0, offset)}
      {error && !isLong ? explain(part) : part}
      {word.slice(end)}
    </span>
  );
  return (
    <span
      className={cn(
        'relative flex max-w-[min(100%,524px)] items-center rounded-[8px] border-2 border-transparent bg-dc-background-mod-subtle transition-colors duration-100 ease-in-out',
        !editing && 'motion-safe:animate-[dc-tag-edited_.2s_ease-in-out]',
        marked && 'border-dc-background-feedback-mod-critical bg-dc-background-surface-high',
        selected && 'bg-dc-interactive-background-selected',
        selected && marked && 'border-dc-text-feedback-critical',
        editing && 'bg-transparent',
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={(event) => event.stopPropagation()}
    >
      <span className="relative min-w-0 overflow-hidden p-1">
        <input
          type="text"
          aria-label={word}
          aria-invalid={Boolean(error || invalid)}
          value={word}
          disabled={disabled}
          readOnly={readOnly}
          className={cn('absolute inset-0 size-full bg-transparent p-1 outline-none', !editing && 'opacity-0')}
          onMouseDown={(event) => {
            if (!locked && (event.metaKey || event.ctrlKey)) {
              event.preventDefault();
              onSelect();
            }
          }}
          onFocus={() => {
            if (!locked) onStart();
          }}
          onChange={(event) => onEdit(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (locked || event.nativeEvent.isComposing || (event.key === 'Tab' && event.shiftKey)) return;
            if (event.key !== 'Enter' && event.key !== 'Tab' && !(event.key === 'Backspace' && !word.trim())) return;
            event.preventDefault();
            event.stopPropagation();
            focus();
          }}
          onBlur={() => {
            if (!editing) return;
            setExpired(false);
            onFinish();
          }}
        />
        {error && isLong ? explain(text) : text}
      </span>
      {!editing && (
        <button
          type="button"
          aria-label="Remove"
          disabled={locked}
          className="flex shrink-0 cursor-pointer items-center self-stretch rounded-[4px] px-[3px] text-dc-text -outline-offset-2 outline-dc-border-focus focus-visible:outline-2"
          onMouseDown={(event) => event.preventDefault()}
          onClick={onRemove}
        >
          <Icon name="x-small" size={12} />
        </button>
      )}
    </span>
  );
}
