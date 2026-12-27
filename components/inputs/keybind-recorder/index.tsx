import { useState, type ComponentProps, type KeyboardEvent, type MouseEvent } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { KeyCombo } from '#components/key-combo';

const KEY_NAMES: Readonly<Record<string, string>> = { Control: 'ctrl', Meta: 'cmd', Alt: 'alt', Shift: 'shift', ' ': 'space', '+': 'plus', ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Delete: 'del', Escape: 'esc' };
const MAC_SYMBOLS: Readonly<Record<string, string>> = { ctrl: '⌃', cmd: '⌘', meta: '⌘', alt: '⌥', shift: '⇧', space: '␣', enter: '↵', backspace: '⌫', del: '⌦', esc: '⎋', pageup: '⇞', pagedown: '⇟', up: '↑', down: '↓', left: '←', right: '→', home: '↖', end: '↘', tab: '⇥' };
const SIGN_KEYS: Readonly<Record<number, string>> = { 186: ';', 187: '=', 188: ',', 189: '-', 190: '.', 191: '/', 192: '`', 219: '[', 220: '\\', 221: ']', 222: "'" };
const MODIFIERS = new Set(['Control', 'Meta', 'Alt', 'Shift']);

/** Alt and Shift change the typed character: Alt+C is "ç" on a Mac. The key code stays the same. */
function readKey({ key, keyCode }: KeyboardEvent): string {
  const letter = String.fromCharCode(keyCode);
  const name = SIGN_KEYS[keyCode] ?? (/[A-Z0-9 ]/.test(letter) ? letter : key);
  return KEY_NAMES[name] ?? name.toLowerCase();
}

function readShortcut(event: KeyboardEvent): string {
  const { ctrlKey, metaKey, altKey, shiftKey, key } = event;
  const keys = [ctrlKey && 'ctrl', metaKey && 'cmd', altKey && 'alt', shiftKey && 'shift', !MODIFIERS.has(key) && readKey(event)];
  return keys.filter(Boolean).join('+');
}

function formatShortcut(shortcut: string, platform: 'mac' | 'windows'): string {
  return shortcut.split('+').map((key) => keyLabel(key, platform)).join(' + ').toUpperCase();
}

/** The name on a Mac is its sign, also after the side in `right ctrl`. */
function keyLabel(key: string, platform: 'mac' | 'windows'): string {
  return platform === 'mac' ? key.replace(/^(right )?(.+)$/, (_, side = '', name) => side + (MAC_SYMBOLS[name] ?? name)) : key;
}

export interface KeybindRecorderProps extends Omit<ComponentProps<'div'>, 'onChange'> {
  /** The keys, joined with a plus, such as `ctrl+shift+m`. Change them yourself in `onChange`. */
  shortcut?: string;
  /** The keys at first, when you do not set `shortcut`. The reset button of `keycaps` goes back to them. */
  defaultShortcut?: string;
  /** `mac` draws the signs of a Mac for keys such as Cmd and Shift, `windows` writes their names. */
  platform?: ComponentProps<typeof KeyCombo>['platform'];
  /** Draws it while it waits for keys, for screenshots. */
  recording?: boolean;
  /** Draws the keys as keycaps, with two icon buttons to edit and reset them. */
  keycaps?: boolean;
  /** Dims it. It cannot record. */
  disabled?: boolean;
  /** Called after each key you press while it records, and by the reset button. Holding Ctrl alone already gives `ctrl`. */
  onChange?: (shortcut: string) => void;
}

export function KeybindRecorder({ shortcut, defaultShortcut = '', platform = 'mac', recording, keycaps, disabled, onChange, className, ...props }: KeybindRecorderProps) {
  const [recorded, setRecorded] = useState(defaultShortcut);
  const current = shortcut ?? recorded;
  const [isStarted, setIsStarted] = useState(false);
  const [usesKeyboard, setUsesKeyboard] = useState(false);
  const isRecording = recording || isStarted;

  function change(next: string) {
    setRecorded(next);
    onChange?.(next);
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (!isStarted) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.key === 'Escape') return setIsStarted(false);
    change(readShortcut(event));
    if (!MODIFIERS.has(event.key)) setIsStarted(false);
  }

  /** A click anywhere starts and stops it. The box takes the focus, so that the keys arrive here. A click with the keyboard has no `detail`. */
  function toggle({ currentTarget, detail }: MouseEvent<HTMLElement>) {
    if (disabled) return;
    currentTarget.focus();
    setUsesKeyboard(detail === 0);
    setIsStarted(!isStarted);
  }

  return (
    <div
      role="group"
      tabIndex={-1}
      className={cn(
        'flex h-11 min-w-60 items-center rounded-[8px] border border-dc-input-border bg-dc-input-background font-dc text-[14px]/[22px] font-semibold text-dc-text-strong transition-[border,color] duration-150',
        usesKeyboard && isStarted ? 'outline-offset-0 focus:outline-4 focus:outline-dc-focus-ring' : 'outline-none',
        disabled ? 'cursor-not-allowed opacity-30' : !isRecording && 'cursor-pointer focus-within:border-dc-border-strong hover:border-dc-border-strong',
        isRecording && 'animate-[dc-keybind-recording_1s_ease-in_infinite] border-dc-red-400/60 text-dc-text-feedback-critical shadow-[0_0_6px_color-mix(in_srgb,var(--dc-red-400)_30%,transparent)]',
        className,
      )}
      onClick={toggle}
      onMouseDown={(event) => event.preventDefault()}
      onKeyDown={handleKeyDown}
      onBlur={() => setIsStarted(false)}
      {...props}
    >
      <span className="flex min-w-0 flex-1 items-center overflow-hidden pl-2.5">
        {!current && !isRecording && <span className="truncate text-dc-input-placeholder-text">No Keybind Set</span>}
        {current && (keycaps ? <KeyCombo shortcut={current.split('+').map((key) => keyLabel(key, platform)).join('+')} platform={platform} /> : <span className="truncate">{formatShortcut(current, platform)}</span>)}
      </span>
      {keycaps ? (
        <span className="flex shrink-0 items-center gap-1 pr-1.5">
          <Button variant="secondary" size="sm" icon="keyboard" label="Edit keybind" disabled={disabled} />
          <Button variant="secondary" size="sm" icon="retry" label="Reset to default" disabled={disabled || current === defaultShortcut} onClick={(event) => {
            event.stopPropagation();
            change(defaultShortcut);
          }} />
        </span>
      ) : (
        <span className="shrink-0 p-1">
          <Button variant={isRecording ? 'danger-secondary' : 'secondary'} size="sm" disabled={disabled}>
            {isRecording ? 'Stop Recording' : current ? 'Edit Keybind' : 'Record Keybind'}
          </Button>
        </span>
      )}
    </div>
  );
}
