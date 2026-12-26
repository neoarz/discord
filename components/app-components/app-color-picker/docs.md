An App Color Picker is the field for a color in a form that an app opens. Place it in an [App Field](/components/app-field) of a [Modal](/components/modal).

A click on the field opens a [Custom Color Picker](/components/custom-color-picker) below it. The field remembers the color itself. To keep it yourself, set `value` and change it in `onChange`.

Set `clearable` when the field is not `required`. The cross then removes the color, and `onChange` gets `null`.

## Examples

### basic: With and Without a Color
