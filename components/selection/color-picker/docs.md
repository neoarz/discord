A Color Picker offers a set of colors, as in the settings of a role. The first large swatch is the default color. The second opens a [Custom Color Picker](/components/custom-color-picker) to mix any other.

A color that is not among the swatches is shown in the second large one, with a check mark.

Without `color`, it keeps the choice itself, and `defaultValue` is the first one. When you do set `color`, it only changes when you change it in `onChange`.

```tsx
const [color, setColor] = useState('#3498db');
<ColorPicker aria-label="Role color" color={color} onChange={setColor} />
```

## Examples

### basic: States

The pencil on the second large swatch is always white, unless that color is chosen and light. While the default color is chosen, the swatch is empty, so in the light theme the pencil cannot be seen, as in Discord.

### gradients: Gradients

`ColorPickerGradient` is the picker for a role with two colors.
