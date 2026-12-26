import { useRef, useState, type ComponentProps, type KeyboardEvent, type RefObject } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import { useSelectPopover } from '#components/select';
import { TEXT_INPUT_BOX_CLASS } from '#components/text-input';

const DAY_NAMES = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const WEEKS = 6;
const DAY_STEPS: Readonly<Record<string, number>> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };

function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

function dayKey(date: Date): string {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((part) => String(part).padStart(2, '0')).join('-');
}

function monthKey(day: string): string {
  return day.slice(0, 7);
}

/** `2026-12-25` in the local time zone. */
function parseDay(value: string | undefined): Date | undefined {
  const [year, month, day] = (value ?? '').split('-').map(Number);
  return year && month && day ? new Date(year, month - 1, day) : undefined;
}

export interface DatePickerCalendarProps extends Omit<ComponentProps<'div'>, 'onSelect' | 'defaultValue'> {
  /** The chosen day, written as `2026-12-25`. */
  value?: string;
  /** The first day that can be chosen, written as `2026-12-25`. Earlier days are dimmed. */
  min?: string;
  /** The last day that can be chosen, written as `2026-12-25`. Later days are dimmed. */
  max?: string;
  /** Called with the day someone clicks, written as `2026-12-25`. */
  onSelect?: (value: string) => void;
}

export function DatePickerCalendar({ value, min = '', max = '9999', onSelect, className, ...props }: DatePickerCalendarProps) {
  const [today] = useState(() => new Date());
  const selected = parseDay(value) ?? today;
  const [month, setMonth] = useState(() => new Date(selected.getFullYear(), selected.getMonth(), 1));
  const [focused, setFocused] = useState(dayKey(selected));
  const [previousValue, setPreviousValue] = useState(value);
  if (value !== previousValue) {
    setPreviousValue(value);
    setMonth(new Date(selected.getFullYear(), selected.getMonth(), 1));
    setFocused(dayKey(selected));
  }
  const gridRef = useRef<HTMLDivElement>(null);
  const first = addDays(month, -month.getDay());
  const isAllowed = (key: string) => key >= min && key <= max;
  const previousMonth = new Date(month.getFullYear(), month.getMonth() - 1, 1);
  const nextMonth = new Date(month.getFullYear(), month.getMonth() + 1, 1);
  const days = Array.from({ length: WEEKS * 7 }, (_, index) => addDays(first, index));
  const isReachable = (key: string) => isAllowed(key) && monthKey(key) === monthKey(dayKey(month));
  const tabStop = isReachable(focused) ? focused : days.map(dayKey).find(isReachable);

  function handleKeyDown(event: KeyboardEvent) {
    const step = DAY_STEPS[event.key];
    const day = parseDay(tabStop);
    if (!step || !day) return;
    event.preventDefault();
    const wanted = dayKey(addDays(day, step));
    const key = wanted < min ? min : wanted > max ? max : wanted;
    const next = parseDay(key) ?? day;
    setMonth(new Date(next.getFullYear(), next.getMonth(), 1));
    setFocused(key);
    requestAnimationFrame(() => gridRef.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus());
  }

  return (
    <div className={cn('w-fit rounded-[4.8px] border border-dc-border-subtle bg-dc-background-surface-higher p-5 text-center font-dc text-[12.8px] text-dc-text-strong', className)} {...props}>
      <div className="relative mb-2.5 border-b border-dc-primary-800/30 pb-5 text-[13px]/[20px] font-semibold uppercase dc-light:border-dc-primary-200/20">
        {monthKey(dayKey(previousMonth)) >= monthKey(min) && <MonthButton label="Previous month" className="left-0 rotate-180" onClick={() => setMonth(previousMonth)} />}
        {month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        {monthKey(dayKey(nextMonth)) <= monthKey(max) && <MonthButton label="Next month" className="right-0" onClick={() => setMonth(nextMonth)} />}
      </div>
      <div className="mb-[18px] flex text-[13px]/[13px] font-medium text-dc-primary-100/60 uppercase dc-light:text-dc-primary-500/60" aria-hidden>
        {DAY_NAMES.map((name) => <span key={name} className="w-10">{name}</span>)}
      </div>
      <div ref={gridRef} className="grid h-60 w-70 grid-cols-7 grid-rows-[repeat(6,2.5rem)] overflow-hidden rounded-[3px]" onKeyDown={handleKeyDown}>
        {days.map((day, index) => {
          const key = dayKey(day);
          return (
            <button
              key={key}
              type="button"
              tabIndex={key === tabStop ? 0 : -1}
              aria-label={day.toLocaleDateString('en-US', { dateStyle: 'full' })}
              aria-pressed={key === value}
              disabled={!isAllowed(key)}
              className={cn(
                'relative flex cursor-pointer items-start justify-center border-t border-l border-dc-border-subtle leading-10 outline-none enabled:hover:bg-dc-background-brand enabled:hover:text-white focus-visible:inset-ring focus-visible:inset-ring-dc-border-focus',
                'disabled:cursor-default disabled:bg-dc-primary-630 disabled:font-medium disabled:text-dc-primary-100/30 dc-light:disabled:bg-black/4 dc-light:disabled:text-black/20',
                index % 7 === 6 && 'border-r border-r-dc-primary-800 dc-light:border-r-dc-primary-200',
                index >= days.length - 7 && 'border-b border-b-dc-primary-800 dc-light:border-b-dc-primary-200',
                day.getMonth() !== month.getMonth() && 'font-medium text-dc-primary-100/30 dc-light:text-dc-primary-500/30',
                key === dayKey(new Date()) && 'font-bold',
                key === value && 'after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-dc-background-brand',
              )}
              onClick={() => {
                setFocused(key);
                onSelect?.(key);
              }}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MonthButton({ label, className, onClick }: { label: string; className: string; onClick: () => void }) {
  return (
    <button type="button" aria-label={label} className={cn("dc-focus-ring absolute top-0 size-[18px] cursor-pointer rounded-[2px] border border-dc-primary-800 bg-(image:--dc-image-calendar-arrow) bg-size-[6px_12px] bg-center bg-no-repeat dc-light:border-dc-primary-200 dc-light:bg-(image:--dc-image-calendar-arrow-light)", className)} onClick={onClick} />
  );
}

export interface DatePickerProps extends Omit<DatePickerCalendarProps, 'onSelect' | 'onChange'> {
  /** The day that is chosen at first, written as `2026-12-25`. Without it and `value`, the box is empty. */
  defaultValue?: string;
  /** Dims the box. The calendar cannot be opened. */
  disabled?: boolean;
  /** Draws the calendar open under the box, for screenshots. */
  open?: boolean;
  /** Called with the new day, written as `2026-12-25`. */
  onChange?: (value: string) => void;
}

export function DatePicker({ value, defaultValue = '', min, max, disabled, open, onChange, className, ...props }: DatePickerProps) {
  const [picked, setPicked] = useState(defaultValue);
  const [isOpened, setIsOpened] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const current = value ?? picked;
  const date = parseDay(current)?.toLocaleDateString('en-US', { dateStyle: 'medium' });

  function select(next: string) {
    if (disabled) return;
    setPicked(next);
    setIsOpened(false);
    onChange?.(next);
  }

  const calendar = <DatePickerCalendar className="shadow-[0_0_0_1px_color-mix(in_srgb,var(--dc-primary-700)_60%,transparent),0_2px_10px_0_var(--dc-opacity-black-20)] dc-light:shadow-[0_0_0_1px_color-mix(in_srgb,var(--dc-primary-300)_30%,transparent),0_2px_10px_0_rgb(0_0_0/.08)]" value={current} min={min} max={max} onSelect={select} />;
  return (
    <div
      ref={boxRef}
      className={cn('w-full', className)}
      onBlur={({ currentTarget, relatedTarget }) => !currentTarget.contains(relatedTarget) && setIsOpened(false)}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !isOpened) return;
        event.stopPropagation();
        setIsOpened(false);
      }}
      {...props}
    >
      <button
        type="button"
        aria-label={date ? `Date, ${date}` : 'Date'}
        aria-haspopup="dialog"
        aria-expanded={open || isOpened}
        disabled={disabled}
        className={cn(TEXT_INPUT_BOX_CLASS, 'dc-focus-ring grid min-h-10 cursor-pointer grid-cols-[1fr_auto] gap-2 px-3 py-2 text-left outline-offset-0 disabled:cursor-not-allowed disabled:opacity-50')}
        onClick={() => setIsOpened(!isOpened)}
      >
        <span className="min-w-0">{date}</span>
        <Icon name="calendar" size={18} className="text-dc-interactive-icon" />
      </button>
      {open && <div className="mt-1">{calendar}</div>}
      {isOpened && !open && !disabled && <DatePickerPopover anchor={boxRef}>{calendar}</DatePickerPopover>}
    </div>
  );
}

function DatePickerPopover({ anchor, children }: { anchor: RefObject<HTMLElement | null>; children: ComponentProps<'div'>['children'] }) {
  const ref = useRef<HTMLDivElement>(null);
  useSelectPopover(ref, anchor, undefined, false);
  return <div ref={ref} popover="manual" tabIndex={-1} className="fixed inset-auto m-0 overflow-visible border-0 bg-transparent p-0">{children}</div>;
}
