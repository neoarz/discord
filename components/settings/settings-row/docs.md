A Settings Row is one line on a settings page. Place it in a [Settings Category](/components/settings-category), or in a field set of a [Settings View](/components/settings-view) with `flush`.

The control is the child of the row, such as a [Switch](/components/switch), a [Select](/components/select) or a [Slider](/components/slider).

## Settings Row Types

| Name | Used for | Control |
|---|---|---|
| `switch` | Something that is on or off | A Switch on the right |
| `select` | A choice from a list | A Select on the right, as wide as its longest option |
| `field` | A control that needs the full width | A Slider, Radio Group or Text Input under the label |
| `button` | An action, or a text without a control | Buttons on the right, or none |
| `link` | A way to another page | None. The whole row can be clicked |

## The Label and Its Control

In a `switch`, `select` or `field`, the row gives its child an `id`, connects it to the label and the description for screen readers, and passes `disabled` on. This only works with a single child. If you wrap the control in a `div`, the `div` gets them instead.

The value belongs to the control, not to the row:

```tsx
<SettingsRow label="Show emoji reactions">
  <Switch checked={isShown} onChange={(event) => setIsShown(event.currentTarget.checked)} />
</SettingsRow>
```

In a `button` row, set `disabled` on the button itself.

## Links in the Description

A Markdown link in the `description` goes to a website. For a text that does something in Discord, use `SettingsRowTextButton`.

```tsx
<SettingsRow label="Deafen" description={<SettingsRowTextButton onClick={play}>Preview Sound</SettingsRowTextButton>}>
  <Switch />
</SettingsRow>
```

## Examples

### basic: Types

### switch: Switch

With a badge, a link, a text button and a notice that says why the row is disabled.

### select: Select

### slider: Slider

### radio-group: Radio Group

### button: Buttons

### link: Links

The second row is drawn as if the pointer is over it.

### text: Text

Rows of the type `button` without a button.
