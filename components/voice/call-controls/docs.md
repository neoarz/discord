Place Call Controls below the [Call Tiles](/components/call-tile). For the small box above the user panel, use a [Voice Panel](/components/voice-panel). The controls stay dark in the light theme, as the call does.

## Sections

A `CallControls` holds one or more `CallControlsSection`, each a box around buttons that belong together. Disconnect stands beside them, without a section, and is `wide`.

```tsx
<CallControls aria-label="Call controls">
  <CallControlsSection>
    <CallControlsButton icon="microphone" label="Mute" />
    <CallControlsButton icon="video" label="Turn On Camera" />
  </CallControlsSection>
  <CallControlsButton icon="phone-hang-up" label="Disconnect" variant="disconnect" wide />
</CallControls>
```

Right-click a button with a `menu` to open it. The arrow is hidden on screens 456 pixels wide or narrower.

## Call Controls Button Variants

| Name | Used for |
|---|---|
| `default` | A button that is off, such as the camera before you turn it on |
| `active` | A lighter box, while what the button opens is open, such as the soundboard |
| `success` | Green, while your camera or screen is on |
| `danger` | Red, while you are muted |
| `join` | Solid green, to join a call |
| `disconnect` | Solid red, to leave a call |

The button does not change by itself. When you mute, change the `icon`, the `label` and the `variant` together.

## Menus

Set `menu` to a [Context Menu](/components/context-menu) to add an arrow that opens it. The button beside the arrow keeps its own `onClick`.

## Examples

### basic: Call Controls
