A Toggle Icon Button turns something on or off, such as a microphone or a favorite. For an icon that starts an action, use a [Button](/components/button) with an `icon`.

Use `selectedIcon` to show another icon while it is on, such as a filled star in place of an outline.

## Keep the State

Without `selected`, the button remembers by itself if it is on. Use `defaultSelected` to start with it on.

To keep the state yourself, set `selected` and change it in `onSelect`.

```tsx
const [muted, setMuted] = useState(false);

<ToggleIconButton
  variant="danger"
  icon="microphone"
  selectedIcon="microphone-slash"
  label={muted ? 'Unmute' : 'Mute'}
  selected={muted}
  onSelect={setMuted}
/>
```

## Examples

### basic: Variants and Sizes
