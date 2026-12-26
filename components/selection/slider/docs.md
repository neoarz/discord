A Slider is for a setting people adjust until it feels right, such as a volume. When they need an exact number, use a [Stepper](/components/stepper). In the settings, put it in a [Settings Row](/components/settings-row) with `type="field"`.

While someone drags the handle or uses the keyboard, a bubble over it shows how far it is, in percent. Set `formatValue` to show something else, such as the value itself.

## Markers

With two or more `markers`, the handle stops only at them, and their texts take the place of the bubble. Set `min` and `max` to the first and last marker, so that they fill the bar.

```tsx
<Slider
  aria-label="Chat font scaling"
  min={12}
  max={24}
  markers={[12, 14, 15, 16, 18, 20, 24]}
  defaultMarker={16}
  defaultValue={16}
  formatMarker={(size) => `${size}px`}
/>
```

With `snap={false}`, the markers are only a guide. The handle then follows `step`, and the bubble is back.

## Examples

### basic: Volume and Markers
