A Permission Toggle sets one permission of a role or a member in the settings of a channel. Those settings are a [Settings View](/components/settings-view).

## Permission Toggle Values

| Name | Sign | Meaning |
|---|---|---|
| `deny` | A red cross | Not allowed in this channel |
| `passthrough` | A slash | Not set here, so the permissions of the server decide |
| `allow` | A green check | Allowed in this channel |

## Keep the Choice

Set `defaultValue` and the toggle remembers the choice itself. To keep it yourself, set `value` and change it in `onChange`.

```tsx
const [value, setValue] = useState<PermissionToggleValue>('passthrough');

<PermissionToggle label="Send Messages" value={value} onChange={setValue} />
```

The left and right arrows move focus without changing the permission. Press Enter or Space to apply the focused choice.

## Name It

The toggle draws no text, so screen readers need a name. Set `label`, or point `aria-labelledby` to the text beside it. Inside a [Settings Row](/components/settings-row) this is done for you.

## Examples

### basic: Values
