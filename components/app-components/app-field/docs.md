An App Field is one line of a form that an app opens: a label with a control below it. Discord's API calls it a Label.

Place it in a [Modal](/components/modal). As its child, use one control, such as a [Text Input](/components/text-input), a [Text Area](/components/text-area), an [App Select](/components/app-select), an [App File Upload](/components/app-file-upload), an [App Color Picker](/components/app-color-picker), a [Radio Group](/components/radio-group) or a [Checkbox Group](/components/checkbox-group).

```tsx
<AppField label="Reason" description="Shown to the member." required>
  <TextArea />
</AppField>
```

The label names the control for screen readers, so do not set an `aria-label` on it. This needs the control to be the only child.

An optional [Radio Group](/components/radio-group) has a Clear selection button after you choose an option. Clearing it calls the group’s `onChange` with an empty string. Use nonempty option values.

A single [Checkbox](/components/checkbox) stands in the form without an App Field. Write its label as the children, and use its own `description`.

## Errors

Set `error` to say what is wrong. It only changes the label. Leave `error` out when all is well: an empty text also turns the label red.

## App Field Limits

Discord enforces these limits when your app sends the form.

| Field | Limit |
|---|---|
| `label` | 45 characters |
| `description` | 100 characters |

## Examples

### basic: Fields of a Form
