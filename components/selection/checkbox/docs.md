A Checkbox is for a choice that counts when you confirm it, such as "Don't show this again" in a [Modal](/components/modal). For a setting that changes right away, use a [Switch](/components/switch). For a list of them, use a [Checkbox Group](/components/checkbox-group).

Its children are the label. Without a label, give it an `aria-label`.

## Checked State

It is a normal checkbox input. Set `defaultChecked` and let it keep the state, or set `checked` and change it in `onChange`.

```tsx
<Checkbox checked={isMuted} onChange={(event) => setIsMuted(event.currentTarget.checked)}>
  Mute this channel
</Checkbox>
```

## Examples

### states: States
