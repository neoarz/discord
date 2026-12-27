A Custom Color Picker mixes any color: drag on the large field to make it stronger or darker, move the bar for its hue, or type its code. The [Color Picker](/components/color-picker) opens one from its second large swatch, so use this one alone only when you do not need the swatches.

It knows only full colors, without transparency. A code has six digits, or three for short, with or without `#`.

## Eyedropper

The button for picking a color from the screen only calls `onPickFromScreen`. Set `color` with the result.

```tsx
<CustomColorPicker color={color} onChange={setColor} onPickFromScreen={async () => setColor(await pickColor())} />
```

## Examples

### basic: With Suggested Colors
