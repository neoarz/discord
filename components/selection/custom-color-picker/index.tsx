import { useState, type ComponentProps, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { cn } from '#utils';
import { TextInput, TextInputButton } from '#components/text-input';

interface Hsv {
  readonly hue: number;
  readonly saturation: number;
  readonly brightness: number;
}

const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

function toHsv(hex: string): Hsv | undefined {
  const code = HEX.exec(hex.trim())?.[1];
  if (!code) return undefined;
  const digits = code.length === 3 ? code.replace(/./g, '$&$&') : code;
  const [red = 0, green = 0, blue = 0] = [0, 2, 4].map((start) => parseInt(digits.slice(start, start + 2), 16) / 255);
  const brightness = Math.max(red, green, blue);
  const range = brightness - Math.min(red, green, blue);
  const sector = { [blue]: (red - green) / range + 4, [green]: (blue - red) / range + 2, [red]: ((green - blue) / range + 6) % 6 }[brightness] ?? 0;
  return { hue: range === 0 ? 0 : sector * 60, saturation: brightness === 0 ? 0 : range / brightness, brightness };
}

function toHex({ hue, saturation, brightness }: Hsv): string {
  const channel = (offset: number) => {
    const sector = (offset + hue / 60) % 6;
    const value = brightness * (1 - saturation * Math.max(0, Math.min(sector, 4 - sector, 1)));
    return Math.round(value * 255).toString(16).padStart(2, '0');
  };
  return `#${channel(5)}${channel(3)}${channel(1)}`;
}

const STEPS: Readonly<Record<string, readonly [number, number]>> = { ArrowLeft: [-0.01, 0], ArrowRight: [0.01, 0], ArrowUp: [0, 0.01], ArrowDown: [0, -0.01] };

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export interface CustomColorPickerProps extends Omit<ComponentProps<'div'>, 'color' | 'onChange'> {
  /** The color, as a hex code with six digits such as `#5865f2`. Change it yourself in `onChange`. */
  color?: string;
  /** The color at first, when you do not set `color`. */
  defaultColor?: string;
  /** Hex codes for a row of swatches under the code field. */
  suggestedColors?: readonly string[];
  /** Reports each move during a drag instead of waiting for release. */
  eagerUpdate?: boolean;
  /** Called with the hex code after a drag, a full code or a swatch click. */
  onChange?: (color: string) => void;
  /** Called by the eyedropper button in the code field, shown only when this is set. Picking the color is up to you. */
  onPickFromScreen?: () => void;
}

export function CustomColorPicker({ color, defaultColor = '#5865f2', suggestedColors = [], eagerUpdate = false, onChange, onPickFromScreen, className, ...props }: CustomColorPickerProps) {
  const [picked, setPicked] = useState<Hsv>(() => toHsv(defaultColor) ?? { hue: 0, saturation: 0, brightness: 0 });
  const [draft, setDraft] = useState<string>();
  const [dragging, setDragging] = useState(false);
  const [previous, setPrevious] = useState(color);
  if (previous !== color) {
    setPrevious(color);
    if (color?.toLowerCase() !== toHex(picked)) setDraft(undefined);
    if (color && color.toLowerCase() !== toHex(picked)) {
      setPicked(toHsv(color) ?? picked);
      setDragging(false);
    }
  }
  const outside = dragging || color === undefined || color.toLowerCase() === toHex(picked) ? undefined : toHsv(color);
  const current = outside ?? picked;
  const hex = toHex(current);

  function change(next: Hsv, preview = false) {
    setPicked(next);
    if (!preview || eagerUpdate) onChange?.(toHex(next));
  }

  function startDrag({ currentTarget, pointerId }: PointerEvent<HTMLElement>) {
    currentTarget.setPointerCapture(pointerId);
    setDraft(undefined);
    setDragging(true);
    setPicked(current);
  }

  function finishDrag() {
    if (dragging && !eagerUpdate) onChange?.(hex);
    setDragging(false);
  }

  function moveOnField(event: PointerEvent<HTMLElement>) {
    const { currentTarget, clientX, clientY, buttons, pointerId, type } = event;
    if (buttons !== 1) return;
    if (type === 'pointerdown') startDrag(event);
    else if (!currentTarget.hasPointerCapture(pointerId)) return;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    change({ ...current, saturation: clamp((clientX - left) / width), brightness: 1 - clamp((clientY - top) / height) }, true);
  }

  function handleKeyDown(event: KeyboardEvent) {
    const step = STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    change({ ...current, saturation: clamp(current.saturation + step[0]), brightness: clamp(current.brightness + step[1]) });
  }

  return (
    <div role="group" aria-label="Pick a Color" className={cn('flex w-[254px] flex-col gap-4 rounded-[4px] border border-dc-border-subtle bg-dc-background-base-low p-4 font-dc shadow-[var(--dc-shadow-border),var(--dc-shadow-high)]', className)} style={{ '--picker-hue': `hsl(${current.hue} 100% 50%)` } as CSSProperties} {...props}>
      <div>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Saturation and brightness"
          aria-valuenow={Math.round(current.saturation * 100)}
          aria-valuetext={`Saturation ${Math.round(current.saturation * 100)}%, brightness ${Math.round(current.brightness * 100)}%`}
          className="dc-focus-ring relative h-[150px] cursor-crosshair touch-none rounded-[3px] bg-(--picker-hue) bg-[linear-gradient(to_top,#000,transparent),linear-gradient(to_right,#fff,transparent)]"
          onPointerDown={moveOnField}
          onPointerMove={moveOnField}
          onPointerUp={finishDrag}
          onPointerCancel={() => setDragging(false)}
          onKeyDown={handleKeyDown}
        >
          <span className="absolute size-1 -translate-1/2 rounded-full shadow-[0_0_0_1.5px_#fff,inset_0_0_1px_1px_rgb(0_0_0/0.3),0_0_1px_2px_rgb(0_0_0/0.4)]" style={{ left: `${current.saturation * 100}%`, top: `${(1 - current.brightness) * 100}%` }} />
        </div>
        <div className="relative my-2 h-2 rounded-[3px] bg-[linear-gradient(to_right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)]">
          <input
            type="range"
            aria-label="Hue"
            min={0}
            max={359}
            value={Math.round(current.hue)}
            className="peer absolute inset-0 m-0 size-full cursor-crosshair opacity-0"
            onPointerDown={startDrag}
            onPointerUp={finishDrag}
            onPointerCancel={() => setDragging(false)}
            onChange={({ currentTarget }) => change({ ...current, hue: currentTarget.valueAsNumber }, dragging)}
          />
          <span className="pointer-events-none absolute -top-[3px] h-4 w-2 -translate-x-0.5 rounded-[3px] bg-white shadow-[0_0_2px_rgb(0_0_0/0.6)] outline-dc-focus-ring peer-focus-visible:outline-2" style={{ left: `${(current.hue / 360) * 100}%` }} />
        </div>
      </div>
      <TextInput
        aria-label="Hex color code"
        prefix="#"
        maxLength={6}
        value={draft ?? hex.slice(1)}
        onChange={({ currentTarget: { value } }) => {
          const next = toHsv(value);
          setDraft(value);
          if (next) change(next);
        }}
        onPaste={(event) => {
          const pasted = event.clipboardData.getData('text').trim().replace(/^#/, '');
          const next = toHsv(pasted);
          if (!next) return;
          event.preventDefault();
          setDraft(pasted);
          change(next);
        }}
        onBlur={() => setDraft(undefined)}
        trailing={onPickFromScreen && <TextInputButton icon="eye-dropper" aria-label="Pick a color from the page" onClick={onPickFromScreen} />}
      />
      {suggestedColors.length > 0 && (
        <div className="flex flex-wrap justify-center gap-3">
          {suggestedColors.map((suggested) => (
            <button key={suggested} type="button" aria-label={`Color ${suggested}`} className="dc-focus-ring size-[34px] cursor-pointer rounded-[4px] border border-dc-primary-400" style={{ backgroundColor: suggested }} onClick={() => change(toHsv(suggested) ?? current)} />
          ))}
        </div>
      )}
    </div>
  );
}
