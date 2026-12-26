A Keybind Recorder lets people choose a shortcut by pressing it. Discord uses it in the settings for voice, clips and its other shortcuts. To only show a shortcut, use a [Key Combo](/components/key-combo).

A click anywhere on it starts the recording. It ends with the first key that is not Ctrl, Cmd, Alt or Shift. Escape or a second click stops it too, so Escape itself cannot be recorded.

## Shortcuts

A shortcut is written as lowercase names joined with a plus, always with `ctrl`, `cmd`, `alt` and `shift` first. A few keys have short names: `space`, `plus`, `esc`, `del`, `up`, `down`, `left` and `right`.

`onChange` is also called while only Ctrl or Shift is held, so wait for a full shortcut before you save it. An empty text means that there is no shortcut.

## Examples

### basic: States
