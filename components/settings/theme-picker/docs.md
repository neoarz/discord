The Theme Picker is on the Appearance page of user settings. Place it in a [Settings Category](/components/settings-category). For the gradient themes, use the [Color Theme Picker](/components/color-theme-picker).

The picker remembers the selected theme itself: set the first one with `defaultValue` and listen with `onSelect`. It does not change the colors of the page.

## Theme Picker Themes

| Name | Tooltip | Tile |
|---|---|---|
| `light` | Light | White |
| `ash` | Ash | Dark gray |
| `dark` | Dark | Almost black |
| `onyx` | Onyx | Black |
| `system` | Sync with computer | Light or dark to match the computer, with an arrow |

Use `systemTheme` to show a different preference on the Sync with computer tile. The left and right arrows move focus. Press Enter or Space to choose a new theme.

## Tiles of Your Own

`ThemePickerTile` is one tile. Pass some as children to add them after the themes, or use them in a list of your own. A tile does not remember that it is selected, so set `selected` yourself.

```tsx
<ThemePickerTile label="Sunset" background="linear-gradient(#48288c, #db7f4b)" selected={theme === 'sunset'} onClick={() => setTheme('sunset')} />
```

## Examples

### basic: Themes and Tiles
