A Field gives a control its label, description and messages. Use it in Discord's own windows, such as a [Modal](/components/modal).

There are two others like it: [Settings Row](/components/settings-row) for the settings, and [App Field](/components/app-field) for a form that an app opens.

## The Control

The field gives its child the label and the description for screen readers, makes it red when there is an `error`, and passes `disabled` on. This works with a single child. If you wrap the control in a `div`, the `div` gets them instead.

```tsx
<Field label="Slowmode" error="Enter a number.">
  <TextInput defaultValue="soon" />
</Field>
```

Only one message is shown under the control: `error` first, then `success`, then `helperText`. The count of a text goes to the end of the same line, in `trailing`.

```tsx
<Field label="Nickname" helperText="Only this server sees it." trailing={<TextInputCount text={name} maxLength={32} />}>
  <TextInput value={name} maxLength={32} onChange={(event) => setName(event.currentTarget.value)} />
</Field>
```

## Examples

### basic: Labels and Messages
