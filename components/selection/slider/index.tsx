import { useState, type ChangeEvent, type ComponentProps, type CSSProperties, type KeyboardEvent } from 'react';
import { cn } from '#utils';
import { TooltipBubble } from '#components/tooltip';

export interface SliderProps extends Omit<ComponentProps<'input'>, 'type' | 'size' | 'value' | 'defaultValue' | 'min' | 'max' | 'step' | 'onChange'> {
  /** The number the handle is at. Change it yourself in `onChange`. */
  value?: number;
  /** The number at first, when you do not set `value`. Without it, that is `min`. */
  defaultValue?: number;
  /** The number at the left end. */
  min?: number;
  /** The number at the right end. */
  max?: number;
  /** The distance between two values. It is ignored while the handle snaps to `markers`. */
  step?: number;
  /** Numbers that get a line and a text above the bar. With two or more, the handle snaps to them. */
  markers?: readonly number[];
  /** Set it to `false` to let the handle stop between the `markers`. */
  snap?: boolean;
  /** The marker with the brighter text, for the value Discord starts with. */
  defaultMarker?: number;
  /** Makes the text of a marker. Without it, the number itself is shown. */
  formatMarker?: (value: number) => string;
  /** Makes the text of the bubble. Without it, the bubble shows how far the handle is, in percent. */
  formatValue?: (value: number) => string;
  /** Keeps the bubble open, for screenshots. There is no bubble while the handle snaps to `markers`. */
  open?: boolean;
  /** Called with the new number while someone moves the handle. */
  onChange?: (value: number) => void;
}

const GROWN = '[--bar-size:6px] [--grabber-size:20px]';

const THUMB =
  '[&::-webkit-slider-thumb]:size-(--grabber-size) [&::-webkit-slider-thumb]:transition-[width,height] [&::-webkit-slider-thumb]:duration-100 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-dc-border-normal [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-dc-low [&::-webkit-slider-thumb]:cursor-ew-resize disabled:[&::-webkit-slider-thumb]:cursor-not-allowed focus-visible:[&::-webkit-slider-thumb]:outline-4 focus-visible:[&::-webkit-slider-thumb]:outline-dc-focus-ring';

export function Slider({ value, defaultValue, min = 0, max = 100, step = 1, markers: unsortedMarkers, snap = true, defaultMarker, formatMarker = String, formatValue, open, onChange, onKeyDown, className, disabled, ...props }: SliderProps) {
  const [moved, setMoved] = useState(defaultValue ?? min);
  const [isDragged, setIsDragged] = useState(false);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
  const isActive = !disabled && (open || isDragged || isKeyboardFocused);
  const markers = unsortedMarkers && [...unsortedMarkers].sort((a, b) => a - b);
  const stops = snap && markers && markers.length > 1 ? markers : undefined;
  const selected = value ?? moved;
  const index = stops ? closestIndex(stops, selected) : 0;
  const current = stops?.[index] ?? onStep(selected, min, max, step);

  function percentage(number: number) {
    return max === min ? 0 : Math.min(100, Math.max(0, ((number - min) / (max - min)) * 100));
  }

  const percent = percentage(current);
  const style: CSSProperties & { '--slider-value': string } = { '--slider-value': `${percent}%` };

  function change(next: number) {
    if (next === current) return;
    setMoved(next);
    onChange?.(next);
  }

  function handleChange({ currentTarget }: ChangeEvent<HTMLInputElement>) {
    const next = currentTarget.valueAsNumber;
    change(stops?.[closestIndex(stops, next)] ?? next);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event);
    if (!stops || event.defaultPrevented) return;
    const right = getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1;
    const keys: Record<string, number> = {
      ArrowUp: index + 1, ArrowDown: index - 1, ArrowRight: index + right, ArrowLeft: index - right,
      Home: 0, End: stops.length - 1, PageUp: index + 1, PageDown: index - 1,
    };
    const target = keys[event.key];
    if (target === undefined) return;
    event.preventDefault();
    change(stops[target] ?? current);
  }

  return (
    <div className={cn('relative w-full [--bar-size:4px] [--grabber-size:16px]', !disabled && 'hover:[--bar-size:6px] hover:[--grabber-size:20px]', isActive && GROWN, markers?.length ? 'h-12' : 'h-6', disabled && 'opacity-50', className)} style={style}>
      {markers && (
        <div className="absolute inset-x-[5px] top-0">
          {markers.map((marker) => (
            <div key={marker} className="group/mark absolute -ms-3 flex h-12 w-6 flex-col items-center justify-between select-none" style={{ insetInlineStart: `${percentage(marker)}%` }}>
              <span className={cn('pl-px text-[12px]/[16px] font-medium text-dc-text-subtle group-first/mark:translate-x-[calc(50%-5px)] group-last/mark:translate-x-[calc(-50%+5px)]', marker === defaultMarker && 'text-dc-text')}>{formatMarker(marker)}</span>
              <span className="h-6 w-0.5 rounded-[12px] bg-dc-slider-track-background" />
            </div>
          ))}
        </div>
      )}
      <div className="absolute inset-x-0 bottom-[calc((24px-var(--bar-size))/2)] h-(--bar-size) overflow-hidden rounded-[4px] bg-dc-slider-track-background transition-[height,bottom] duration-100">
        <div className="box-content h-full w-(--slider-value) border border-white/10 bg-dc-background-brand" />
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={stops ? 'any' : step}
        value={current}
        disabled={disabled}
        aria-valuetext={formatValue?.(current) ?? (stops && formatMarker(current))}
        className={cn('absolute bottom-0 left-[calc(5px-var(--grabber-size)/2)] m-0 h-6 w-[calc(100%-10px+var(--grabber-size))] appearance-none transition-[left,width] duration-100 bg-transparent outline-none disabled:cursor-not-allowed', THUMB)}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onPointerDown={() => setIsDragged(true)}
        onPointerUp={() => setIsDragged(false)}
        onPointerCancel={() => setIsDragged(false)}
        onFocus={({ currentTarget }) => setIsKeyboardFocused(!isDragged && currentTarget.matches(':focus-visible'))}
        onBlur={() => setIsKeyboardFocused(false)}
        {...props}
      />
      {!stops && isActive && (
        <div className="pointer-events-none absolute inset-x-[5px] bottom-[30px]">
          <TooltipBubble className="absolute bottom-0 left-(--slider-value) -translate-x-1/2">{formatValue?.(current) ?? `${percent.toFixed(0)}%`}</TooltipBubble>
        </div>
      )}
    </div>
  );
}

/** The browser moves its handle to the closest step too. */
function onStep(value: number, min: number, max: number, step: SliderProps['step']): number {
  const inside = Math.min(Math.max(value, min), max);
  const size = Number(step);
  if (!(size > 0)) return inside;
  const steps = Math.min(Math.round((inside - min) / size), Math.floor((max - min) / size));
  return Number((min + steps * size).toFixed(10));
}

function closestIndex(markers: readonly number[], value: number): number {
  return markers.reduce((closest, marker, index) => (Math.abs(marker - value) < Math.abs((markers[closest] ?? marker) - value) ? index : closest), 0);
}
