import { useEffect, useId, useRef, useState, type ComponentProps, type FocusEvent, type KeyboardEvent, type RefObject } from 'react';
import { cn } from '#utils';
import { Tag } from '#components/tag';
import { SelectBox, SelectList, SelectOptionContent, nextOption, selectValue, type SelectOption } from './select-list';

export { SelectBox, SelectList, SelectOptionContent, nextOption, selectValue, useSelectPopover, type SelectOption } from './select-list';

export interface SelectProps extends Omit<ComponentProps<'button'>, 'value' | 'defaultValue' | 'onChange' | 'children'> {
  /** Enables browser autofill for the selected value. */
  autoComplete?: string;
  /** The choices in the list. */
  options?: readonly SelectOption[];
  /** The `value` of the selected option, or an array of them with `multiple`. Change it yourself in `onChange`. */
  value?: string | readonly string[];
  /** What is selected at first, when you do not set `value`. */
  defaultValue?: string | readonly string[];
  /** Lets people select more than one option. Each one becomes a tag in the box. */
  multiple?: boolean;
  /** The text in the box while nothing is selected. It is also the accessible name if you do not set `aria-label`. */
  placeholder?: string;
  /** Shows a button that removes the whole selection. Escape does the same while the list is closed. */
  clearable?: boolean;
  /** Lets the tags of `multiple` go on in a second line. Without it, they are cut off at the edge. */
  wrapTags?: boolean;
  /** Shows moving dots in the list in place of the options. */
  loading?: boolean;
  /** Shows the selection in a box that cannot be opened, without dimming it. */
  readOnly?: boolean;
  /** How many options fit in the list before it scrolls. Without it, that is 5. */
  maxVisible?: number;
  /** Draws the list open under the box, for screenshots. */
  open?: boolean;
  /** Called with the values of all selected options. It is always an array, also without `multiple`. */
  onChange?: (value: readonly string[]) => void;
}

const TYPING_PAUSE = 750;

/** Discord's own select menu. The one in an app's message is AppSelect. */
export function Select({ options = [], value, defaultValue = [], multiple = false, placeholder = 'Select...', clearable, wrapTags, loading, readOnly, maxVisible, open, disabled, name, form, autoComplete, onClick, onKeyDown, onChange, className, ...props }: SelectProps) {
  const [picked, setPicked] = useState<readonly string[]>([defaultValue].flat());
  const [isOpened, setIsOpened] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [usesMouse, setUsesMouse] = useState(false);
  const typed = useRef({ text: '', at: 0 });
  const boxRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const values = value === undefined ? picked : [value].flat();
  const selected = options.filter((option) => values.includes(selectValue(option)));
  const isOpen = open || (isOpened && !disabled);
  const activeOption = isOpened && !loading ? options[activeIndex ?? -1] : undefined;

  useEffect(() => {
    if (!isOpened) return;
    const dismiss = (event: MouseEvent) => {
      if (event.target instanceof Node && !boxRef.current?.parentElement?.contains(event.target)) setIsOpened(false);
    };
    document.addEventListener('click', dismiss, true);
    return () => document.removeEventListener('click', dismiss, true);
  }, [isOpened]);

  function change(next: readonly string[]) {
    setPicked(next);
    onChange?.(next);
  }

  function clear() {
    change([]);
    boxRef.current?.querySelector('button')?.focus();
  }

  function show(index = Math.max(options.findIndex((option) => option === selected.at(-1)), 0)) {
    if (readOnly || disabled) return;
    boxRef.current?.querySelector('button')?.focus();
    setActiveIndex(options.length > 0 ? index : null);
    setIsOpened(true);
  }

  function pick(option: SelectOption | undefined) {
    if (!option || option.disabled || disabled || readOnly) return;
    const picked = selectValue(option);
    if (!multiple) {
      change([picked]);
      setIsOpened(false);
    } else {
      const others = selected.map(selectValue).filter((other) => other !== picked);
      change(values.includes(picked) ? others : [...others, picked]);
    }
  }

  function handleBlur({ currentTarget, relatedTarget }: FocusEvent) {
    if (!currentTarget.contains(relatedTarget)) setIsOpened(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    onKeyDown?.(event);
    if (readOnly || event.defaultPrevented || event.nativeEvent.isComposing || event.keyCode === 229) return;
    const { key } = event;
    setUsesMouse(false);
    if (key === 'Tab') {
      if (!multiple) pick(activeOption);
      setIsOpened(false);
      return;
    }
    if (multiple && selected.length && (key === 'Backspace' || key === 'ArrowLeft' || key === 'ArrowRight')) {
      event.stopPropagation();
      focusSelectTag(boxRef, key === 'ArrowLeft' ? 0 : -1);
    } else if (event.altKey && key === 'ArrowDown') {
      if (!isOpened) show();
    } else if (event.altKey && key === 'ArrowUp' && isOpened) {
      if (activeOption && !activeOption.disabled) pick(activeOption);
      else setIsOpened(false);
    } else if (key === 'Escape' && isOpened) {
      event.stopPropagation();
      setIsOpened(false);
    } else if (key === 'Escape' && clearable && selected.length > 0) {
      event.stopPropagation();
      clear();
    } else if (key === 'Enter' || key === ' ') {
      event.stopPropagation();
      if (isOpened) pick(activeOption);
      else show();
    } else if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'].includes(key)) {
      if (isOpened) setActiveIndex(nextOption(key, activeIndex, options.length));
      else if (key === 'Home') show(0);
      else if (key === 'End') show(options.length - 1);
      else show();
    } else if (key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) {
      const isSameWord = event.timeStamp - typed.current.at < TYPING_PAUSE;
      const text = (isSameWord ? typed.current.text : '') + key.toLowerCase();
      typed.current = { text, at: event.timeStamp };
      const match = options.findIndex(({ label }) => label.toLowerCase().startsWith(text));
      if (match < 0) return;
      show(match);
    } else return;
    event.preventDefault();
  }

  return (
    <div className={cn('w-full min-w-0 font-dc text-[16px]/[20px]', className)} onPointerDown={() => setUsesMouse(true)} onPointerMove={() => setUsesMouse(true)} onBlur={handleBlur}>
      <SelectBox ref={boxRef} isOpen={isOpen} disabled={disabled} readOnly={readOnly} invalid={props['aria-invalid'] === true} onClear={clearable && selected.length > 0 ? clear : undefined} onToggle={() => (isOpened ? setIsOpened(false) : show())}>
        <button
          type="button"
          role="combobox"
          aria-label={placeholder}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-busy={loading}
          form={form}
          aria-controls={isOpen ? listId : undefined}
          aria-activedescendant={activeOption ? `${listId}-${activeIndex}` : undefined}
          disabled={disabled}
          aria-readonly={readOnly}
          className="absolute inset-0 cursor-pointer aria-readonly:cursor-default rounded-[8px] outline-none disabled:cursor-not-allowed"
          onClick={(event) => {
            onClick?.(event);
            if (event.defaultPrevented) return;
            if (isOpened) setIsOpened(false);
            else show();
          }}
          onKeyDown={handleKeyDown}
          {...props}
        />
        <span className={cn('pointer-events-none relative flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none]', multiple && selected.length > 0 ? 'p-1' : 'pl-1', wrapTags && 'flex-wrap')}>
          {selected.length === 0 && <span className="truncate py-1 pr-1 pl-2 text-dc-input-placeholder-text">{placeholder}</span>}
          {!multiple && selected[0] && <SelectOptionContent option={selected[0]} showDescription={false} className="min-h-[38px] text-dc-text-strong" />}
          {multiple && <SelectTags box={boxRef} tags={selected.map(({ label, value }) => ({ label, value }))} wrap={wrapTags} fixed={disabled || readOnly} onRemove={pick} />}
        </span>
      </SelectBox>
      <SelectValues name={name} form={form} disabled={disabled} autoComplete={autoComplete} options={options} multiple={multiple} values={values} onChange={change} />
      {isOpen && <SelectList id={listId} tabIndex={-1} anchor={open ? undefined : boxRef} options={options} selected={values} activeIndex={activeIndex} usesMouse={usesMouse} multiple={multiple} loading={loading} maxVisible={maxVisible} onPick={pick} />}
    </div>
  );
}

export interface SelectTagProps {
  /** The selected option. Its label and picture are shown. */
  option: SelectOption;
  /** Dims the tag. It cannot be removed. */
  disabled?: boolean;
  /** The remove button does nothing. The tag is not dimmed. */
  fixed?: boolean;
  /** Called by the remove button of the tag. */
  onRemove: () => void;
}

export function SelectTag({ option: { label, icon, emoji, avatar, image }, disabled, fixed, onRemove }: SelectTagProps) {
  return <Tag truncated size="sm" icon={icon} emoji={emoji} avatar={avatar} image={image} disabled={disabled} tabIndex={fixed ? -1 : undefined} className={cn('shrink-0', fixed ? 'pointer-events-none' : 'pointer-events-auto')} onRemove={onRemove}>{label}</Tag>;
}

type SelectValuesProps = Pick<SelectProps, 'name' | 'form' | 'disabled' | 'autoComplete' | 'multiple' | 'onChange'> & {
  /** The options of the native field used for form submission. */
  options: readonly SelectOption[];
  /** The selected values submitted with the form. */
  values: readonly string[];
};

export function SelectValues({ name, form, disabled, autoComplete, multiple, options, values, onChange }: SelectValuesProps) {
  if (!name && (!autoComplete || autoComplete === 'off')) return null;
  const known = values.filter((value) => options.some((option) => selectValue(option) === value));
  return (
    <select
      aria-hidden
      tabIndex={-1}
      className="sr-only"
      name={name}
      form={form}
      disabled={disabled}
      autoComplete={autoComplete}
      multiple={multiple}
      value={multiple ? known : known[0] ?? ''}
      onChange={(event) => onChange?.(Array.from(event.currentTarget.selectedOptions, (option) => option.value))}
    >
      {!multiple && !known.length && <option value="" disabled />}
      {options.map((option) => <option key={selectValue(option)} value={selectValue(option)}>{option.label}</option>)}
    </select>
  );
}

export function focusSelectTag(box: RefObject<HTMLDivElement | null>, index: number) {
  [...box.current?.querySelectorAll<HTMLElement>('[data-select-tag]:not([aria-disabled=true])') ?? []].at(index)?.focus();
}

type SelectTagsProps = {
  /** The field to return focus to after removing the last tag. */
  box: RefObject<HTMLDivElement | null>;
  /** The selected options, in order. */
  tags: readonly SelectOption[];
  /** Lets tags continue on a second line. */
  wrap?: boolean;
  /** Dims all tags. */
  disabled?: boolean;
  /** Prevents removing any of the tags. */
  fixed?: boolean;
  /** Called with the option to remove. */
  onRemove: (option: SelectOption) => void;
};

export function SelectTags({ box, tags, wrap, disabled, fixed, onRemove }: SelectTagsProps) {
  const values = tags.map(selectValue).join();
  const group = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (wrap || !values) return;
    const timeout = setTimeout(() => {
      // `scrollIntoView` would also scroll the page.
      const row = group.current?.parentElement;
      row?.scrollTo({ left: row.scrollWidth, behavior: 'smooth' });
    }, 10);
    return () => clearTimeout(timeout);
  }, [values, wrap]);

  if (!tags.length) return null;
  const enabled = tags.filter((option) => !disabled && !option.disabled);
  return (
    <span ref={group} role="group" aria-label="Selected" className="contents">
      {tags.map((option) => {
        const index = enabled.indexOf(option);
        const isDimmed = index < 0;
        return (
          <span
            key={selectValue(option)}
            data-select-tag
            role="group"
            aria-label={option.label}
            aria-disabled={isDimmed}
            tabIndex={-1}
            className="block max-w-full shrink-0 rounded-[4px] outline-dc-border-focus focus-visible:outline-2"
            onKeyDown={(event) => {
              const { key } = event;
              if (key === 'ArrowLeft' || key === 'ArrowRight') {
                focusSelectTag(box, (index + (key === 'ArrowLeft' ? -1 : 1)) % enabled.length);
              } else if (key === 'Backspace' || key === 'Delete') {
                if (enabled.length > 1) focusSelectTag(box, index + 1 < enabled.length ? index + 1 : index - 1);
                else box.current?.querySelector<HTMLElement>('[role=combobox]')?.focus();
                onRemove(option);
              } else return;
              event.stopPropagation();
              event.preventDefault();
            }}
          >
            <SelectTag option={option} disabled={isDimmed} fixed={fixed} onRemove={() => onRemove(option)} />
          </span>
        );
      })}
    </span>
  );
}
