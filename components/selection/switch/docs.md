A Switch turns one setting on or off right away. In a window with a button to confirm, use a [Checkbox](/components/checkbox).

On a settings page, place it without a label in a [Settings Row](/components/settings-row), which draws the texts and names it. Elsewhere, its children are the label on its left. Without either, give it an `aria-label`.

## On and Off

It is a normal checkbox input. Set `defaultChecked` and let it keep the state, or set `checked` and change it in `onChange`.

```tsx
<Switch checked={isHidden} onChange={(event) => setIsHidden(event.currentTarget.checked)}>
  Hide my activity
</Switch>
```

## Examples

### states: Off and On

### labels: Labels

With a description, disabled, and with icons in the handle.
