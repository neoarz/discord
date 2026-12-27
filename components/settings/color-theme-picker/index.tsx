import { useId, useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import { movePickerFocus, ThemePickerTile } from '#components/theme-picker';
import { Tooltip } from '#components/tooltip';
import { COLOR_THEME_PICKER_THEMES, type ColorTheme } from './color-theme-picker-themes';

export { COLOR_THEME_PICKER_THEMES, type ColorTheme };

const SHADES = {
  light: 'linear-gradient(var(--dc-opacity-white-48), var(--dc-opacity-white-48))',
  dark: 'linear-gradient(var(--dc-opacity-black-20), var(--dc-opacity-black-20))',
  custom: 'linear-gradient(var(--custom-theme-shade), var(--custom-theme-shade))',
} as const;

export function colorThemePickerBackground({ background, appearance }: ColorTheme) {
  return `${SHADES[appearance]}, ${background}`;
}

export interface ColorThemePickerProps {
  /** The themes to choose from. Without it, the picker shows Discord's own. */
  themes?: readonly ColorTheme[];
  /** The name of the theme that is selected at first, or `Custom Theme` for the one in `custom`. */
  defaultValue?: string;
  /** The person's own theme, as any CSS background. It fills the first tile. Without it, that tile has a colored ring and cannot be selected. */
  custom?: string;
  /** Buttons on the right for people without Nitro, such as "Preview Theme". They also add a box around the picker and a link to Nitro. */
  actions?: ReactNode;
  /** Called with the name of the clicked theme. The first tile gives `Custom Theme`, also when `custom` is not set. */
  onSelect?: (name: string) => void;
  /** Classes for the outer box. */
  className?: string;
}

export function ColorThemePicker({ themes = COLOR_THEME_PICKER_THEMES, defaultValue, custom, actions, onSelect, className }: ColorThemePickerProps) {
  const [selected, setSelected] = useState(defaultValue);

  function pick(name: string) {
    setSelected(name);
    onSelect?.(name);
  }

  return (
    <div className={cn('font-dc', actions && 'rounded-[12px] border border-dc-border-normal bg-dc-background-base-lower p-6', className)}>
      <div className="flex items-center justify-between">
        <div>
          <h4 className="flex items-center gap-0.5 text-[16px]/[20px] font-semibold text-dc-text">
            Color Themes
            <Tooltip label="Exclusive to Nitro"><Icon name="nitro-wheel" size={16} /></Tooltip>
          </h4>
          <p className="text-[14px]/[18px] text-dc-text-subtle">
            {actions ? <>Unlock more themes with <a className="text-dc-text-link hover:underline" href="https://discord.com/nitro">Nitro</a>.</> : 'Make Discord yours. Only with Nitro.'}
          </p>
        </div>
        {actions && <div className="flex shrink-0 gap-3">{actions}</div>}
      </div>
      <div role="radiogroup" aria-orientation="horizontal" onKeyDown={movePickerFocus} aria-label="Color Themes" className="flex flex-wrap gap-2 pt-6">
        <span className="relative">
          <ThemePickerTile
            label="Custom Theme"
            tabIndex={0}
            showSelectionCircle={Boolean(custom) && selected === 'Custom Theme'}
            background={custom && `${SHADES.custom}, ${custom}`}
            className="flex items-center justify-center text-dc-interactive-icon shadow-[inset_0_0_0_1px_var(--dc-border-strong)] [--custom-theme-shade:var(--dc-opacity-black-40)] dc-light:[--custom-theme-shade:var(--dc-background-mod-subtle)]"
            onClick={() => (custom ? pick('Custom Theme') : onSelect?.('Custom Theme'))}
          >
            <Icon name="paint-palette" className={cn('drop-shadow-[0_1px_4px_rgb(0_0_0/.14)]', custom && 'text-white')} />
          </ThemePickerTile>
          {!custom && <NewRing />}
        </span>
        {themes.map((theme, index) => (
          <ThemePickerTile key={theme.name} tabIndex={index === 0 ? 0 : undefined} label={theme.name} selected={theme.name === selected} background={colorThemePickerBackground(theme)} onClick={() => pick(theme.name)} />
        ))}
      </div>
    </div>
  );
}

function NewRing() {
  const id = useId();
  return (
    <svg aria-hidden viewBox="0 0 68 68" fill="none" className="pointer-events-none absolute -top-1 -left-1 size-14 drop-shadow-[0_0_4px_rgb(180_115_245/.44)]">
      <rect x="4" y="4" width="60" height="60" rx="8" stroke={`url(#${id})`} strokeWidth="2" />
      <linearGradient id={id} x1="34" y1="2" x2="34" y2="65.75" gradientUnits="userSpaceOnUse"><stop stopColor="#b473f5" /><stop offset="1" stopColor="#e292aa" /></linearGradient>
    </svg>
  );
}
