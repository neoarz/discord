The Color Theme Picker is on the Appearance page of user settings, below the [Theme Picker](/components/theme-picker). It remembers the selected theme itself: set the first one with `defaultValue` and listen with `onSelect`.

It only shows the tiles. It does not change the colors of the page.

## With and Without Nitro

- For someone with Nitro, leave out `actions`
- For someone without it, set `actions` to the buttons that offer Nitro. The picker then gets a box around it and a link to Nitro

## The Custom Theme Tile

The first tile is for a theme people make themselves. It always calls `onSelect` with `Custom Theme`. Use the call to open your editor. A check appears only when a custom theme is active and `custom` supplies its colors.

## Themes in Other Places

`COLOR_THEME_PICKER_THEMES` holds Discord's themes. `colorThemePickerBackground` gives the CSS background of one, with the shade Discord puts over it.

```tsx
import { COLOR_THEME_PICKER_THEMES, colorThemePickerBackground } from 'discord/color-theme-picker';

{COLOR_THEME_PICKER_THEMES.map((theme) => (
  <div key={theme.name} className="size-12" style={{ background: colorThemePickerBackground(theme) }} />
))}
```

## Examples

### basic: Both Pickers
