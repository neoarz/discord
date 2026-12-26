A Text Input is for a name, a link or a number. For several lines use a [Text Area](/components/text-area), and to search a list a [Search Bar](/components/search-bar).

Place it inside a [Field](/components/field) in Discord's own windows, or an [App Field](/components/app-field) in a form that an app opens. It takes everything a normal `input` does, such as `value`, `maxLength` and `readOnly`. Set `aria-invalid` to draw it in red.

## Start and End of the Box

At the start stand `icon`, `leading` and `prefix`, in that order. Most boxes need only one of them.

At the end there is room for one thing. The reveal button of a password comes first, then the clear button, then `trailing`. To put a button in `leading` or `trailing`, use TextInputButton, which has the right size.

```tsx
<TextInput
  aria-label="Date"
  trailing={<TextInputButton icon="calendar" label="Open calendar" />}
/>
```

TextInputCount is the line that `showCharacterCount` draws. Use it alone for a box of your own.

## App Form Limits

Discord checks these limits when an app opens a form. This component also draws longer texts.

| Field | Limit |
|---|---|
| `placeholder` | 100 characters |
| `defaultValue` | 4000 characters |
| `maxLength` | 4000 |

## Examples

### basic: States

### accessories: Icons, Buttons and Counts

What can stand at the start, at the end and under the box.
