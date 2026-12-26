A Key Combo draws each key of a shortcut as a small keycap. Discord shows it in tooltips and in its list of shortcuts.

A [Tooltip](/components/tooltip) draws one for you when you set its `shortcut`. To let people choose the keys, use a [Keybind Recorder](/components/keybind-recorder).

## Key Names

Write the names in lowercase. `platform` decides how they are drawn.

| Name | On a Mac | On Windows |
|---|---|---|
| `mod` | ⌘ | Ctrl |
| `ctrl` | ⌃ | Ctrl |
| `cmd` | ⌘ | Cmd |
| `alt` | ⌥ | Alt |
| `shift` | ⇧ | Shift |
| `enter` or `return` | ⏎ | Enter |
| `backspace` | ⌫ | Backspace |
| `up`, `down`, `left`, `right` | A filled arrow | A drawn arrow |
| `escape` | Esc | Esc |
| `pageup`, `pagedown` | Page Up, Page Down | Page Up, Page Down |
| `plus` | + | + |
| `any-character` | Any Key | Any Key |

Any other name is drawn as you write it, in capital letters. Use `mod` for shortcuts that are Cmd on a Mac and Ctrl elsewhere.

## Examples

### basic: Shortcuts
