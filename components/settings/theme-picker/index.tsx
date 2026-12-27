import { useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '#utils';
import { Icon, IconCircleCheck } from '#components/icon';
import { Tooltip } from '#components/tooltip';

const TILES = {
  light: { label: 'Light', className: 'bg-white' },
  ash: { label: 'Ash', className: 'bg-dc-primary-600' },
  dark: { label: 'Dark', className: 'bg-dc-plum-20' },
  onyx: { label: 'Onyx', className: 'bg-black' },
  system: { label: 'Sync with computer' },
} as const;

export type ThemePickerTheme = keyof typeof TILES;

const ALL: readonly ThemePickerTheme[] = ['light', 'ash', 'dark', 'onyx', 'system'];

const DARK_QUERY = '(prefers-color-scheme: dark)';

function subscribeToSystemTheme(notify: () => void) {
  const query = window.matchMedia(DARK_QUERY);
  query.addEventListener('change', notify);
  return () => query.removeEventListener('change', notify);
}

/** Horizontal radio groups move focus without changing the choice. */
export function movePickerFocus(event: KeyboardEvent<HTMLElement>) {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  event.stopPropagation();
  const items = [...event.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]:not(:disabled)')];
  const index = items.findIndex((item) => item === event.target);
  const step = event.key === 'ArrowRight' ? 1 : -1;
  if (index >= 0) items.at((index + step) % items.length)?.focus();
}

export interface ThemePickerProps {
  /** The heading above the tiles. */
  title?: string;
  /** The themes to show, in this order. Without it, all five are shown. */
  themes?: readonly ThemePickerTheme[];
  /** The color of "Sync with computer". By default it follows the computer's light or dark setting. */
  systemTheme?: Exclude<ThemePickerTheme, 'system'>;
  /** The theme that is selected at first. Without it, none is. */
  defaultValue?: ThemePickerTheme;
  /** Called with the theme that was clicked. */
  onSelect?: (theme: ThemePickerTheme) => void;
  /** More tiles after the themes, each a ThemePickerTile. */
  children?: ReactNode;
  /** Classes for the row of tiles. */
  className?: string;
}

export function ThemePicker({ title = 'Default Themes', themes = ALL, systemTheme, defaultValue, onSelect, children, className }: ThemePickerProps) {
  const [selected, setSelected] = useState(defaultValue);
  const dark = useSyncExternalStore(subscribeToSystemTheme, () => window.matchMedia(DARK_QUERY).matches, () => true);
  const system = systemTheme ?? (dark ? 'dark' : 'light');
  return (
    <div className="font-dc">
      <h4 className="text-[16px]/[20px] font-semibold text-dc-text">{title}</h4>
      <div role="radiogroup" aria-orientation="horizontal" onKeyDown={movePickerFocus} aria-label={title} className={cn('flex flex-wrap gap-2 pt-6', className)}>
        {themes.map((theme, index) => (
          <ThemePickerTile
            key={theme}
            tabIndex={index === 0 ? 0 : undefined}
            label={TILES[theme].label}
            selected={theme === selected}
            className={cn('flex items-center justify-center shadow-[inset_0_0_0_1px_var(--dc-interactive-text)]', TILES[theme === 'system' ? system : theme].className)}
            onClick={() => {
              setSelected(theme);
              onSelect?.(theme);
            }}
          >
            {theme === 'system' && <Icon data-discord-theme={system} name="refresh" className="text-dc-interactive-icon" />}
          </ThemePickerTile>
        ))}
        {children}
      </div>
    </div>
  );
}

export interface ThemePickerTileProps {
  /** The name in the tooltip, also read by screen readers. */
  label: string;
  /** Draws a blurple border and a check in the corner. */
  selected?: boolean;
  /** Draws the check on the custom theme tile while it still opens the editor. */
  showSelectionCircle?: boolean;
  /** The first tile in a picker also gets a Tab stop. */
  tabIndex?: number;
  /** Draws a lock in the corner. The tile can still be clicked. */
  locked?: boolean;
  /** Draws a red dot in the corner until the tile is selected. */
  badge?: boolean;
  /** Draws the tile faded. It cannot be clicked. */
  disabled?: boolean;
  /** Any CSS background for the tile. */
  background?: string;
  /** Classes for the button inside the tile. */
  className?: string;
  /** Called when an unselected tile is activated. */
  onClick?: () => void;
  /** A picture or an icon on top of the background. */
  children?: ReactNode;
}

export function ThemePickerTile({ label, selected, showSelectionCircle, tabIndex, locked, badge, disabled, background, className, onClick, children }: ThemePickerTileProps) {
  return (
    <Tooltip label={label}>
      <span className="relative block size-12">
        <button
          type="button"
          role="radio"
          tabIndex={tabIndex ?? (selected === false ? -1 : 0)}
          aria-checked={selected ?? false}
          aria-label={label}
          disabled={disabled}
          className={cn('block size-full overflow-hidden rounded-[8px] dc-focus-ring disabled:pointer-events-none disabled:opacity-20', selected ? 'cursor-default' : 'cursor-pointer', className)}
          style={{ background }}
          onClick={selected ? undefined : onClick}
        >
          {children}
        </button>
        {(selected || showSelectionCircle) && (
          <span aria-hidden className="pointer-events-none absolute -inset-0.5 rounded-[8px] shadow-[inset_0_0_0_4px_var(--dc-brand-500)]">
            <IconCircleCheck className="absolute -top-1.5 -right-1.5 text-dc-brand-500" />
          </span>
        )}
        {badge && !selected && <span aria-hidden className="absolute -top-1.5 -right-1.5 z-2 size-[18px] rounded-full bg-dc-red-430 bg-content-box p-px shadow-[inset_0_0_0_2px_var(--dc-background-base-low)]" />}
        {locked && (
          <span aria-hidden className="absolute right-0 bottom-0 z-2 flex size-[18px] items-center justify-center rounded-full bg-dc-background-base-low text-dc-icon-strong">
            <Icon name="lock" size={10} />
          </span>
        )}
      </span>
    </Tooltip>
  );
}
