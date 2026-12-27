import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { cn, moveFocus } from '#utils';
import { ButtonAppDots } from '#components/button';
import { Emoji } from '#components/emoji';
import { IconCircleCheck, Icon } from '#components/icon';
import { useAppSelectPopover } from './app-select-popover';

export { AppSelectSearch, type AppSelectSearchOption, type AppSelectSearchProps } from './app-select-search';

export interface AppSelectOption {
  /** Tells the options apart. Without it the `label` is used, so two options with the same label need it. */
  readonly value?: string;
  /** The name of the option, on one line. */
  readonly label: string;
  /** A smaller text under the label. */
  readonly description?: string;
  /** An emoji before the label, or the URL of a custom one. */
  readonly emoji?: string;
  /** Dims the option. It cannot be selected. */
  readonly disabled?: boolean;
}

export interface AppSelectProps {
  /** The choices, in the order you give them. Without any, the menu does not open. */
  options?: readonly AppSelectOption[];
  /** The `value` of the selected option, or an array of them with `multiple`. Change it yourself in `onChange`. */
  value?: string | readonly string[];
  /** What is selected at first, when you do not set `value`. An array with `multiple`. */
  defaultValue?: string | readonly string[];
  /** Lets people select more than one option. They are drawn as tags in the field. */
  multiple?: boolean;
  /** The most options that can be selected with `multiple`. The others are dimmed then. */
  maxValues?: number;
  /** Selecting the same option again empties the field. With `multiple`, that always works. */
  clearable?: boolean;
  /** The text while nothing is selected. */
  placeholder?: string;
  /** Draws the menu open under the field, for screenshots. */
  open?: boolean;
  /** Draws moving dots in place of the arrow, until the app answers. */
  loading?: boolean;
  /** A red line under the field, such as `This interaction failed`. */
  error?: string;
  /** Dims the field. It cannot be opened. */
  disabled?: boolean;
  /** Called with a list of the selected values, even when only one can be selected. The list is empty after the selection is cleared. */
  onChange?: (value: readonly string[]) => void;
  /** The id of the text that names the field. An AppField sets it for you. */
  'aria-labelledby'?: string;
  /** More classes for the box around the field. It is at most 400 pixels wide, except in an AppField. */
  className?: string;
}

const MOST_VISIBLE = 5;
const BORDERS_WIDTH = 2;

export function AppSelect({ options = [], value, defaultValue = [], multiple = false, maxValues = Infinity, clearable, placeholder = 'Make a selection', open, loading, error, disabled, onChange, 'aria-labelledby': labelId, className }: AppSelectProps) {
  const [picked, setPicked] = useState<readonly string[]>([defaultValue].flat());
  const [isOpened, setIsOpened] = useState(false);
  const values = value === undefined ? picked : [value].flat();
  const isShown = options.length > 0 && (open || (isOpened && !disabled));
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const hasEmoji = options.some(({ emoji }) => emoji);
  const selected = options.filter((option) => values.includes(optionValue(option)));

  useAppSelectPopover(triggerRef, listRef, isShown && !open);
  if (disabled && isOpened) setIsOpened(false);

  useLayoutEffect(() => {
    const list = listRef.current;
    const firstHidden = list?.children[MOST_VISIBLE];
    if (list) list.style.maxHeight = firstHidden instanceof HTMLElement ? `${firstHidden.offsetTop + BORDERS_WIDTH}px` : '';
  }, [isShown, options]);

  useEffect(() => {
    if (!isOpened) return;
    const list = listRef.current;
    (list?.querySelector<HTMLElement>('[aria-selected="true"]:enabled') ?? list?.querySelector<HTMLElement>(':enabled'))?.focus();
    const onPointerDown = ({ target }: PointerEvent) => !(target instanceof Node && ref.current?.contains(target)) && setIsOpened(false);
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isOpened]);

  function close() {
    setIsOpened(false);
    triggerRef.current?.focus();
  }

  /** Also keeps a modal around the field open. */
  function closeOnEscape(event: KeyboardEvent) {
    if (event.key !== 'Escape' || !isOpened) return;
    event.preventDefault();
    event.stopPropagation();
    close();
  }

  function change(next: readonly string[]) {
    setPicked(next);
    onChange?.(next);
  }

  function pick(option: string) {
    if (disabled) return;
    if (!multiple) {
      change(clearable && values.includes(option) ? [] : [option]);
      close();
    } else {
      change(values.includes(option) ? values.filter((other) => other !== option) : [...values, option]);
    }
  }

  return (
    <div
      ref={ref}
      data-discord-app-controls
      onKeyDown={closeOnEscape}
      onBlur={({ currentTarget, relatedTarget }) => relatedTarget && !currentTarget.contains(relatedTarget) && setIsOpened(false)}
      className={cn('relative w-[400px] max-w-full min-w-0 in-data-discord-app-field:w-full text-[16px]/[20px]', disabled && 'cursor-not-allowed opacity-50', className)}
    >
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-busy={loading}
        aria-haspopup="listbox"
        aria-expanded={isShown}
        id={id}
        aria-labelledby={labelId && `${labelId} ${id}`}
        className="flex min-h-10 w-full cursor-pointer items-center gap-2 rounded-[8px] border border-dc-input-border bg-dc-input-background py-2 pr-2 pl-3 text-left font-medium text-dc-input-text dc-focus-ring disabled:cursor-not-allowed"
        onClick={() => setIsOpened(!isOpened)}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowDown') return;
          event.preventDefault();
          setIsOpened(true);
        }}
      >
        {multiple && selected.length > 0 ? <Tags options={selected} /> : <SelectedValue option={selected[0]} placeholder={placeholder} />}
        {loading ? <ButtonAppDots /> : <Icon name="chevron-small-down" size={18} className={cn('shrink-0 text-dc-text', isShown && 'rotate-180')} />}
      </button>
      {isShown && (
        <div
          ref={listRef}
          popover={open ? undefined : 'manual'}
          role="listbox"
          tabIndex={-1}
          onKeyDown={(event) => moveFocus(event, ':enabled')}
          aria-multiselectable={multiple}
          className={cn('dc-scrollbar-thin overflow-x-hidden overflow-y-auto rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-higher p-0', open ? 'relative mt-2' : 'fixed inset-auto m-0')}
        >
          {options.map((option) => (
            <OptionRow key={optionValue(option)} option={option} isSelected={selected.includes(option)} isFull={multiple && selected.length >= maxValues && !selected.includes(option)} isIndented={hasEmoji && !option.emoji} onPick={() => pick(optionValue(option))} />
          ))}
        </div>
      )}
      {error && <AppSelectError>{error}</AppSelectError>}
    </div>
  );
}

export function AppSelectError({ children, className }: {
  /** What went wrong. */
  children: string;
  /** Classes for the error line. */
  className?: string;
}) {
  return (
    <p role="alert" className={cn('my-1 flex items-center gap-2 text-[16px]/[20px] text-dc-text-feedback-critical', className)}>
      <Icon name="circle-error" size={16} className="shrink-0 text-dc-icon-feedback-critical" />
      {children}
    </p>
  );
}

function optionValue({ value, label }: AppSelectOption): string {
  return value ?? label;
}

function SelectedValue({ option, placeholder }: { option: AppSelectOption | undefined; placeholder: string }) {
  if (!option) return <span className="min-w-0 flex-1 truncate text-dc-text-subtle">{placeholder}</span>;
  return (
    <span className="flex min-w-0 flex-1 items-center gap-2">
      {option.emoji && <Emoji value={option.emoji} className="size-[22px]" />}
      <span className="truncate">{option.label}</span>
    </span>
  );
}

function Tags({ options }: { options: readonly AppSelectOption[] }) {
  return (
    <span className="flex min-w-0 flex-1 flex-wrap gap-1 overflow-hidden">
      {options.map(({ value, label, emoji }) => (
        <span key={value ?? label} className="flex h-8 max-w-[230px] shrink-0 items-center rounded-[3px] bg-dc-background-base-low px-2 text-dc-interactive-text-active">
          {emoji && <Emoji value={emoji} className="mr-2 size-4 shrink-0" />}
          <span className="truncate">{label}</span>
        </span>
      ))}
    </span>
  );
}

interface OptionRowProps {
  option: AppSelectOption;
  isSelected: boolean;
  /** As many as allowed are selected, and this one is not. */
  isFull: boolean;
  /** Line up with options that have an emoji. */
  isIndented: boolean;
  onPick: () => void;
}

function OptionRow({ option: { label, description, emoji, disabled }, isSelected, isFull, isIndented, onPick }: OptionRowProps) {
  return (
    <button
      type="button"
      role="option"
      tabIndex={-1}
      aria-selected={isSelected}
      disabled={disabled || isFull}
      className={cn(
        'flex w-full cursor-pointer items-center gap-2 p-2 text-left outline-none enabled:hover:bg-dc-interactive-background-hover enabled:focus-visible:bg-dc-interactive-background-hover disabled:cursor-not-allowed disabled:opacity-50',
        isSelected && 'bg-dc-background-mod-strong enabled:hover:bg-dc-background-mod-strong enabled:focus-visible:bg-dc-background-mod-strong',
      )}
      onClick={onPick}
    >
      {emoji && <Emoji value={emoji} className="size-[22px]" />}
      <span className={cn('min-w-0 flex-1', isIndented && 'ml-[27px]', isFull && 'opacity-60')}>
        <span className="mb-1 block truncate text-[14px]/[18px] font-semibold text-dc-text-strong">{label}</span>
        {description && <span className={cn('block text-[14px]/[18px] text-dc-text-subtle', isSelected && 'font-medium')}>{description}</span>}
      </span>
      {isSelected && <IconCircleCheck size={20} className="shrink-0 text-dc-background-brand" />}
    </button>
  );
}
