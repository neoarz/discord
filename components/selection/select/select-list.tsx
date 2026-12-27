import { Fragment, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { cn } from '#utils';
import { Emoji } from '#components/emoji';
import { Icon, type IconName } from '#components/icon';
import { Spinner } from '#components/spinner';

export interface SelectOption {
  /** What `onChange` gets for this option. Without it, that is the label. Two options with the same label need it. */
  readonly value?: string;
  /** The text of the option. */
  readonly label: string;
  /** Smaller text under the label. It is shown in the list, not in the box. */
  readonly description?: string;
  /** An icon before the label. Set only one of `icon`, `emoji`, `avatar` and `image`. */
  readonly icon?: IconName;
  /** An emoji before the label, or the URL of a custom one. */
  readonly emoji?: string;
  /** The URL of a round picture before the label. */
  readonly avatar?: string;
  /** The URL of a picture before the label that is not cut round. */
  readonly image?: string;
  /** The category of a channel, in small text after its name. Of the other extras, only `icon` is then drawn, smaller and paler. */
  readonly category?: string;
  /** Short text or a [Badge](/components/badge) at the end of the row. */
  readonly trailing?: ReactNode;
  /** The heading above this option. Keep options of the same group next to each other. */
  readonly group?: string;
  /** Dims the option. It cannot be selected. */
  readonly disabled?: boolean;
}

export function selectValue({ value, label }: SelectOption): string {
  return value ?? label;
}

const HEADING_HEIGHT = 26;
const FRAME_HEIGHT = 10;

function listHeight(options: readonly SelectOption[], maxVisible: number): number {
  const shown = options.slice(0, maxVisible);
  const headings = shown.filter(({ group }, index) => group && group !== shown[index - 1]?.group).length;
  return shown.reduce((height, { description }) => height + (description ? 44 : 40), headings * HEADING_HEIGHT + FRAME_HEIGHT);
}

export function useSelectPopover(ref: RefObject<HTMLElement | null>, anchor: RefObject<HTMLElement | null> | undefined, content?: unknown, matchWidth = true, gap = 4): void {
  useLayoutEffect(() => {
    const popover = ref.current;
    const target = anchor?.current;
    if (!popover || !target) return;
    // The top layer is never clipped by a page that scrolls.
    popover.showPopover();
    const place = () => {
      const { left, top, bottom, width } = target.getBoundingClientRect();
      if (matchWidth) popover.style.width = `${width}px`;
      const above = top - gap - popover.offsetHeight;
      const isBelow = bottom + gap + popover.offsetHeight <= window.innerHeight || above < 0;
      popover.style.left = `${Math.max(0, Math.min(left, window.innerWidth - popover.offsetWidth))}px`;
      popover.style.top = `${isBelow ? bottom + gap : above}px`;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(target);
    observer.observe(popover);
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [ref, anchor, content, matchWidth, gap]);
}

export interface SelectListProps {
  /** The id of the list. Each option gets it with its position, such as `id-0`. */
  id: string;
  /** The choices to draw. An empty list shows `emptyText`. */
  options: readonly SelectOption[];
  /** The values of the options with a check mark. */
  selected: readonly string[];
  /** The position of the option the keyboard is on, counted from 0. It is highlighted and scrolled into view. */
  activeIndex: number | null;
  /** Use -1 when another field handles the keyboard for this list. */
  tabIndex?: number;
  /** The mouse was used last, so only the option under it is highlighted. */
  usesMouse?: boolean;
  /** Draws a checkbox on every option, in place of a check mark on the selected one. */
  multiple?: boolean;
  /** How many options fit before the list scrolls. */
  maxVisible?: number;
  /** The text when there are no options. */
  emptyText?: string;
  /** Shows moving dots in place of the options. */
  loading?: boolean;
  /** The element the list hangs from. Without it, the list is drawn where it stands. */
  anchor?: RefObject<HTMLElement | null>;
  /** Called with the option someone clicks. */
  onPick: (option: SelectOption) => void;
}

export function SelectList({ id, options, selected, activeIndex: active, tabIndex = 0, usesMouse, multiple, maxVisible = 5, emptyText = 'No items to show', loading, anchor, onPick }: SelectListProps) {
  const ref = useRef<HTMLDivElement>(null);

  const [cursor, setCursor] = useState<number | null>(null);
  const [mouse, setMouse] = useState(false);
  const standalone = tabIndex !== -1 && !anchor;
  const activeIndex = standalone ? cursor ?? active : active;
  const pointer = standalone ? mouse : usesMouse;
  const sections: { group?: string; start: number; items: SelectOption[] }[] = [];
  options.forEach((option, index) => {
    const previous = sections.at(-1);
    if (previous && previous.group === option.group) previous.items.push(option);
    else sections.push({ group: option.group, start: index, items: [option] });
  });

  useSelectPopover(ref, anchor, options);

  useLayoutEffect(() => {
    if (activeIndex !== null) ref.current?.querySelector('[data-active]')?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, loading]);

  return (
    <div
      ref={ref}
      id={id}
      popover={anchor ? 'manual' : undefined}
      role="listbox"
      tabIndex={standalone ? tabIndex : -1}
      aria-busy={loading}
      aria-activedescendant={standalone && !loading && activeIndex !== null && options[activeIndex] ? `${id}-${activeIndex}` : undefined}
      onFocus={() => {
        if (!standalone || activeIndex !== null) return;
        const index = options.findIndex((option) => selected.includes(selectValue(option)));
        setCursor(Math.max(0, index));
      }}
      onPointerMove={standalone ? () => setMouse(true) : undefined}
      onKeyDown={(event) => {
        if (!standalone || loading || event.nativeEvent.isComposing || event.keyCode === 229) return;
        const key = event.key;
        if (key === 'Enter' || key === ' ') {
          const option = options[activeIndex ?? -1];
          if (option && !option.disabled) onPick(option);
        } else if (['ArrowDown', 'ArrowUp', 'Home', 'End', 'PageDown', 'PageUp'].includes(key)) {
          setCursor(nextOption(key, activeIndex, options.length));
        } else return;
        setMouse(false);
        event.preventDefault();
        event.stopPropagation();
      }}
      aria-multiselectable={multiple}
      className={cn(
        'flex-col p-1 font-dc text-[16px]/[20px] text-dc-text-strong',
        standalone ? 'outline-none' : 'rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-higher shadow-[0_2px_8px_0_rgb(0_0_0/0.16)]',
        anchor ? 'fixed inset-auto m-0 open:flex origin-top transition-[opacity,scale] duration-100 starting:scale-y-96 starting:opacity-50' : 'relative flex',
        !anchor && !standalone && 'mt-1',
      )}
      style={{ maxHeight: options.length > 0 && !loading ? listHeight(options, maxVisible) : undefined }}
      onMouseDown={(event) => {
        event.preventDefault();
        if (standalone) {
          setMouse(true);
          event.currentTarget.focus();
        }
      }}
    >
      {loading && <div className="flex h-10 items-center justify-center"><Spinner type="pulsing-ellipsis" /></div>}
      {!loading && options.length === 0 && <div className="box-content flex min-h-10 items-center justify-center p-2 font-medium wrap-anywhere text-dc-text-muted italic">{emptyText}</div>}
      {!loading && options.length > 0 && <div className={cn('min-h-0 overflow-x-hidden overflow-y-auto', options.length > maxVisible ? 'dc-scrollbar [scrollbar-gutter:stable]' : '[scrollbar-width:none]')}>{sections.map(({ group, start, items }) => {
        const rows = items.map((option, offset) => {
          const index = start + offset;
          const isSelected = selected.includes(selectValue(option));
          return (
            <button
              key={selectValue(option)}
              type="button"
              role="option"
              id={`${id}-${index}`}
              tabIndex={-1}
              aria-selected={isSelected}
              data-active={index === activeIndex || undefined}
              disabled={option.disabled}
              className={cn('group/option flex w-full cursor-pointer rounded-[4px] text-left transition-[background-color] duration-50 ease-in hover:duration-150 hover:ease-out disabled:cursor-not-allowed disabled:opacity-50', pointer ? 'enabled:hover:bg-dc-background-mod-normal' : 'data-active:bg-dc-background-mod-normal data-active:-outline-offset-2 data-active:outline-2 data-active:outline-dc-border-focus')}
              onClick={() => {
                if (standalone) setCursor(index);
                onPick(option);
              }}
            >
              <SelectOptionContent option={option} className="min-h-10" />
              <span className="flex min-w-6 shrink-0 items-center justify-center p-1">
                {multiple ? <OptionCheckbox isChecked={isSelected} /> : isSelected && <Icon name="checkmark-small-bold" size={20} />}
              </span>
            </button>
          );
        });
        if (!group) return <Fragment key={start}>{rows}</Fragment>;
        return (
          <div key={start} role="group" aria-label={group}>
            <div aria-hidden className="p-1 pl-2 text-[14px]/[18px] font-semibold text-dc-text-muted">{group}</div>
            {rows}
          </div>
        );
      })}</div>}
    </div>
  );
}

function OptionCheckbox({ isChecked }: { isChecked: boolean }) {
  return (
    <span className={cn('flex size-5 items-center justify-center rounded-[4px] border', isChecked ? 'border-dc-checkbox-border-selected bg-dc-background-brand text-white' : 'border-dc-checkbox-border bg-dc-checkbox-background')}>
      {isChecked && <Icon name="checkmark-small-bold" size={18} />}
    </span>
  );
}

export interface SelectOptionContentProps {
  /** The option whose label and pictures are drawn. */
  option: SelectOption;
  /** Set it to `false` to leave out the description, as in the box. */
  showDescription?: boolean;
  /** Classes for the outer element. */
  className?: string;
}

export function SelectOptionContent({ option: { label, category, description, icon, emoji, avatar, image, trailing }, showDescription = true, className }: SelectOptionContentProps) {
  const picture = avatar ?? image;
  if (category) {
    return (
      <span className={cn('flex min-w-0 flex-1 items-center pl-3', className)}>
        <span className="flex min-w-0 items-baseline">
          {icon && <Icon name={icon} size={16} className="shrink-0 self-center opacity-30" />}
          <span className="mx-1 truncate font-normal">{label}</span>
          <span className="ml-2 min-w-12 truncate text-[14px]/[16px] font-medium text-dc-input-placeholder-text">{category}</span>
        </span>
      </span>
    );
  }
  return (
    <span className={cn('flex min-w-0 flex-1 items-center gap-1 py-[3px] pr-1 pl-2', className)}>
      {(icon || emoji || picture) && (
        <span className="-ml-2 flex size-8 shrink-0 items-center justify-center text-dc-icon-subtle">
          {icon && <Icon name={icon} size={20} />}
          {emoji && <Emoji value={emoji} className="size-6" />}
          {picture && <img src={picture} alt="" className={cn('size-6 object-contain', avatar && 'rounded-full bg-black object-cover')} />}
        </span>
      )}
      <span className="min-w-0 flex-1">
        {showDescription ? <OptionLabel>{label}</OptionLabel> : <span className="block truncate">{label}</span>}
        {showDescription && description && <span className="block truncate text-[14px]/[18px] text-dc-text-subtle">{description}</span>}
      </span>
      {trailing && <span className="flex shrink-0 items-center text-[14px]/[18px] text-dc-text-subtle">{trailing}</span>}
    </span>
  );
}

function OptionLabel({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [overflow, setOverflow] = useState(0);

  useLayoutEffect(() => {
    const text = ref.current;
    const box = text?.parentElement;
    if (!text || !box) return;
    const observer = new ResizeObserver(() => setOverflow(Math.max(0, text.scrollWidth - box.clientWidth)));
    observer.observe(box);
    return () => observer.disconnect();
  }, [children]);

  return (
    <span className={cn('flex min-w-0 overflow-hidden', overflow > 0 && 'group-[:is(:hover,[data-active])]/option:mask-[linear-gradient(90deg,transparent,#000_8px,#000_calc(100%-8px),transparent)]')}>
      <span
        ref={ref}
        className={cn('relative left-0 inline-block max-w-full truncate', overflow > 0 && 'group-[:is(:hover,[data-active])]/option:left-(--label-end) group-[:is(:hover,[data-active])]/option:max-w-none group-[:is(:hover,[data-active])]/option:overflow-visible group-[:is(:hover,[data-active])]/option:transition-[left] group-[:is(:hover,[data-active])]/option:duration-(--label-duration) group-[:is(:hover,[data-active])]/option:ease-linear')}
        style={{ '--label-end': `${-overflow}px`, '--label-duration': `${overflow / 60}s` } as CSSProperties}
      >
        {children}
      </span>
    </span>
  );
}

export interface SelectBoxProps {
  /** The box, to hang the list from. */
  ref: RefObject<HTMLDivElement | null>;
  /** Turns the arrow around and draws the box as active. */
  isOpen: boolean;
  /** Dims the box and its arrow button. */
  disabled?: boolean;
  /** Draws a paler border and hides the clear button. The arrow button does nothing. */
  readOnly?: boolean;
  /** Draws the box in red. */
  invalid?: boolean;
  /** Draws the arrow at the end. */
  showArrow?: boolean;
  /** Called by the clear button, shown only when this is set. */
  onClear?: () => void;
  /** Called by the arrow button. */
  onToggle: () => void;
  /** The selection, before the clear button and the arrow. */
  children: ReactNode;
}

export function SelectBox({ ref, isOpen, disabled, readOnly, invalid, showArrow = true, onClear, onToggle, children }: SelectBoxProps) {
  return (
    <div
      ref={ref}
      className={cn(
        'relative flex min-h-10 w-full items-stretch rounded-[8px] border border-dc-input-border bg-dc-input-background text-dc-input-text -outline-offset-2 outline-dc-input-border-active transition-[border-color] duration-100',
        invalid && 'border-dc-input-border-error bg-dc-input-background-error outline-dc-input-border-error',
        readOnly && 'border-dc-input-border-readonly',
        disabled && 'cursor-not-allowed opacity-50',
        !disabled && !readOnly && ['focus-within:outline-2', invalid ? 'hover:outline-2' : 'focus-within:border-dc-input-border-active', isOpen && 'outline-2'],
      )}
    >
      {children}
      {onClear && !disabled && !readOnly && (
        <button type="button" aria-label="Clear" className={cn('relative flex cursor-pointer items-center text-dc-icon-subtle outline-none hover:text-dc-icon-strong focus-visible:text-dc-icon-strong', showArrow ? 'px-1' : 'w-9 shrink-0 justify-center pr-1')} onClick={onClear}>
          <Icon name="circle-x" size={showArrow ? 16 : 18} />
        </button>
      )}
      {showArrow && <button type="button" aria-hidden tabIndex={-1} disabled={disabled || readOnly} className="relative flex w-9 shrink-0 cursor-pointer items-center justify-center pr-1 text-dc-icon-strong disabled:cursor-not-allowed" onMouseDown={(event) => event.preventDefault()} onClick={onToggle}>
        <Icon name="chevron-large-down" size={20} className={cn('transition-transform duration-200 ease-out', isOpen && 'rotate-x-180')} />
      </button>}
    </div>
  );
}

export function nextOption(key: string, index: number | null, count: number): number | null {
  if (count === 0) return null;
  const last = count - 1;
  switch (key) {
    case 'ArrowDown': return index === null ? 0 : Math.min(index + 1, last);
    case 'ArrowUp': return index === null ? 0 : Math.max(index - 1, 0);
    case 'PageDown': return index === null ? 0 : Math.min(index + 10, last);
    case 'PageUp': return index === null ? 0 : Math.max(index - 10, 0);
    case 'Home': return 0;
    case 'End': return last;
    default: return index;
  }
}
