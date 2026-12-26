import { useId, useRef, useState, type ComponentProps, type FocusEvent, type KeyboardEvent } from 'react';
import { cn } from '#utils';
import { Tag } from '#components/tag';
import { SelectBox, SelectList, SelectOptionContent, nextOption, selectValue, type SelectOption } from './select-list';

export { SelectBox, SelectList, SelectOptionContent, nextOption, selectValue, useSelectPopover, type SelectOption } from './select-list';

export interface SelectProps extends Omit<ComponentProps<'button'>, 'value' | 'defaultValue' | 'onChange' | 'children'> {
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
export function Select({ options = [], value, defaultValue = [], multiple = false, placeholder = 'Select...', clearable, wrapTags, loading, readOnly, maxVisible, open, disabled, onClick, onKeyDown, onChange, className, ...props }: SelectProps) {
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

  function change(next: readonly string[]) {
    setPicked(next);
    onChange?.(next);
  }

  function clear() {
    change([]);
    boxRef.current?.querySelector('button')?.focus();
  }

  function show(index = Math.max(options.findIndex((option) => option === selected.at(-1)), 0)) {
    if (readOnly) return;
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
      change(values.includes(picked) ? values.filter((other) => other !== picked) : [...values, picked]);
    }
  }

  /** Leaving the field takes the highlighted option, as in Discord. */
  function leave() {
    if (!isOpened) return;
    if (!multiple) pick(activeOption);
    setIsOpened(false);
  }

  function handleBlur({ currentTarget, relatedTarget }: FocusEvent) {
    if (!currentTarget.contains(relatedTarget)) leave();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const { key } = event;
    setUsesMouse(false);
    if (key === 'Tab') return leave();
    if (key === 'Escape' && isOpened) {
      event.stopPropagation();
      setIsOpened(false);
    } else if (key === 'Escape' && clearable && !readOnly && selected.length > 0) {
      event.stopPropagation();
      clear();
    } else if (key === 'Enter' || key === ' ') {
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
    <div className={cn('w-full min-w-0 font-dc text-[16px]/[20px]', className)} onPointerDown={() => setUsesMouse(true)} onBlur={handleBlur}>
      <SelectBox ref={boxRef} isOpen={isOpen} disabled={disabled} readOnly={readOnly} invalid={props['aria-invalid'] === true} onClear={clearable && selected.length > 0 ? clear : undefined} onToggle={() => (isOpened ? setIsOpened(false) : show())}>
        <button
          type="button"
          role="combobox"
          aria-label={placeholder}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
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
          {multiple && selected.map((option) => <SelectTag key={selectValue(option)} option={option} disabled={disabled} onRemove={() => pick({ ...option, disabled: false })} />)}
        </span>
      </SelectBox>
      {isOpen && <SelectList id={listId} anchor={open ? undefined : boxRef} options={options} selected={values} activeIndex={activeIndex} usesMouse={usesMouse} multiple={multiple} loading={loading} maxVisible={maxVisible} onPick={pick} />}
    </div>
  );
}

export interface SelectTagProps {
  /** The selected option. Its label and picture are shown. */
  option: SelectOption;
  /** Dims the tag. It cannot be removed. */
  disabled?: boolean;
  /** Called by the remove button of the tag. */
  onRemove: () => void;
}

export function SelectTag({ option: { label, icon, emoji, avatar, image }, disabled, onRemove }: SelectTagProps) {
  return <Tag truncated size="sm" icon={icon} emoji={emoji} avatar={avatar} image={image} disabled={disabled} className="pointer-events-auto shrink-0" onRemove={onRemove}>{label}</Tag>;
}
