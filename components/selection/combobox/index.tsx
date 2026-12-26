import { useId, useRef, useState, type ComponentProps, type KeyboardEvent } from 'react';
import { cn } from '#utils';
import { SelectBox, SelectList, SelectOptionContent, SelectTag, nextOption, selectValue, type SelectOption } from '#components/select';
import { TEXT_INPUT_FIELD_CLASS } from '#components/text-input';
import { rankOptions } from './combobox-ranking';

export interface ComboboxProps extends Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'type' | 'size'> {
  /** The choices in the list. Typing filters them by `label`. */
  options?: readonly SelectOption[];
  /** The `value` of the selected option, or an array of them with `multiple`. Change it yourself in `onChange`. */
  value?: string | readonly string[];
  /** What is selected at first, when you do not set `value`. */
  defaultValue?: string | readonly string[];
  /** The text that is typed in the box at first. It already filters the list. */
  defaultQuery?: string;
  /** Lets people select more than one option. Each one becomes a tag in the box. */
  multiple?: boolean;
  /** Shows a button that removes the whole selection. Escape does the same while the list is closed. */
  clearable?: boolean;
  /** Lets the tags of `multiple` go on in a second line. Without it, they are cut off at the edge. */
  wrapTags?: boolean;
  /** Draws the tags of `multiple` in the box. Turn it off when you show the selection somewhere else. */
  showTags?: boolean;
  /** Draws the arrow at the end of the box. */
  showArrow?: boolean;
  /** Shows moving dots in the list in place of the options. */
  loading?: boolean;
  /** How many options fit in the list before it scrolls. Without it, that is 5. */
  maxVisible?: number;
  /** Draws the list open under the box, for screenshots. */
  open?: boolean;
  /** Called with the values of all selected options. It is always an array, also without `multiple`. */
  onChange?: (value: readonly string[]) => void;
  /** Called with the typed text, so that you can load options that match. */
  onQueryChange?: (query: string) => void;
}

export function Combobox({ options = [], value, defaultValue = [], defaultQuery = '', multiple = false, placeholder = 'Select...', clearable, wrapTags, showTags = true, showArrow, loading, maxVisible, open, disabled, onChange, onQueryChange, className, ...props }: ComboboxProps) {
  const [picked, setPicked] = useState<readonly string[]>([defaultValue].flat());
  const [query, setQuery] = useState(defaultQuery);
  const [isFiltered, setIsFiltered] = useState(defaultQuery !== '');
  const [isOpened, setIsOpened] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const values = value === undefined ? picked : [value].flat();
  const selected = values.flatMap((picked) => options.find((option) => selectValue(option) === picked) ?? []);
  const found = isFiltered ? rankOptions(options, query) : options;
  const single = !multiple && !isFocused && query === '' ? selected[0] : undefined;
  const tags = multiple && showTags ? selected : [];
  const isOpen = open || (isOpened && !disabled);
  const activeOption = isOpened && !loading ? found[activeIndex ?? -1] : undefined;

  function change(next: readonly string[]) {
    setPicked(next);
    onChange?.(next);
  }

  function resetQuery() {
    setQuery('');
    setIsFiltered(false);
  }

  function close() {
    setIsOpened(false);
    setActiveIndex(null);
    if (multiple) resetQuery();
  }

  function hide() {
    close();
    resetQuery();
  }

  function focusInput() {
    boxRef.current?.querySelector('input')?.focus();
  }

  function clear() {
    change([]);
    resetQuery();
    focusInput();
  }

  function toggle() {
    if (isOpened) return close();
    setIsOpened(true);
    focusInput();
  }

  function startEditing() {
    if (isFocused) return;
    setIsFocused(true);
    if (!multiple && selected[0] && query === '') setQuery(selected[0].label);
  }

  function pick(option: SelectOption | undefined) {
    if (!option || option.disabled || disabled || props.readOnly) return;
    const picked = selectValue(option);
    if (multiple) {
      change(values.includes(picked) ? values.filter((other) => other !== picked) : [...values, picked]);
    } else {
      change([picked]);
      hide();
      setIsFocused(false);
    }
  }

  function handleKeyDown(event: KeyboardEvent) {
    const { key } = event;
    if (props.readOnly) return;
    if (key === 'Escape' && isOpened) {
      event.stopPropagation();
      close();
    } else if (key === 'Escape' && clearable && selected.length > 0) {
      event.stopPropagation();
      clear();
    } else if (key === 'Enter') {
      if (isOpened) pick(activeOption);
      else setIsOpened(true);
    } else if (key === 'Backspace' && query === '' && tags.length > 0) {
      change(values.slice(0, -1));
    } else if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'].includes(key) || (isOpened && (key === 'Home' || key === 'End'))) {
      if (isOpened) setActiveIndex(nextOption(key, activeIndex, found.length));
      setIsOpened(true);
    } else return;
    event.preventDefault();
  }

  return (
    <div className={cn('w-full min-w-0 font-dc text-[16px]/[20px]', className)}>
      <SelectBox ref={boxRef} isOpen={isOpen} disabled={disabled} readOnly={props.readOnly} invalid={props['aria-invalid'] === true} showArrow={showArrow} onClear={clearable && selected.length > 0 ? clear : undefined} onToggle={toggle}>
        <div className={cn('relative flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none]', tags.length > 0 && 'p-1', wrapTags && 'flex-wrap')}>
          {tags.map((option) => <SelectTag key={selectValue(option)} option={option} disabled={disabled} onRemove={() => pick({ ...option, disabled: false })} />)}
          {single && <SelectOptionContent option={single} showDescription={false} className="pointer-events-none absolute inset-y-0 right-0 left-1 text-dc-text-strong" />}
          <input
            role="combobox"
            aria-label={placeholder}
            aria-haspopup="listbox"
            aria-autocomplete="list"
            aria-expanded={isOpen}
            aria-controls={isOpen ? listId : undefined}
            aria-activedescendant={activeOption ? `${listId}-${activeIndex}` : undefined}
            autoComplete="off"
            disabled={disabled}
            placeholder={tags.length > 0 || single ? undefined : placeholder}
            value={query}
            className={cn(TEXT_INPUT_FIELD_CLASS, 'min-w-[min(12ch,80%)] flex-1 pr-2 pl-3', tags.length > 0 ? 'h-[30px] pl-2' : 'h-[38px]')}
            onChange={(event) => {
              setQuery(event.currentTarget.value);
              setIsFiltered(event.currentTarget.value !== '');
              onQueryChange?.(event.currentTarget.value);
              setActiveIndex(null);
              setIsOpened(true);
            }}
            onFocus={startEditing}
            onClick={() => {
              startEditing();
              setIsOpened(!props.readOnly);
            }}
            onBlur={() => {
              setIsFocused(false);
              hide();
            }}
            onKeyDown={handleKeyDown}
            {...props}
          />
        </div>
      </SelectBox>
      {isOpen && <SelectList id={listId} anchor={open ? undefined : boxRef} options={found} emptyText={isFiltered ? `No results for ‘${query}’` : undefined} selected={values} activeIndex={activeIndex} multiple={multiple} loading={loading} maxVisible={maxVisible} onPick={pick} />}
    </div>
  );
}
