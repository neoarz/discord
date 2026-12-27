A Copy Input holds a link or code that people should take with them, such as an invite link or the address of a webhook. A click on the text selects it, and the button copies it.

For a value that is secret, set `hiddenText`. The button still copies the real value.

```tsx
<CopyInput value={webhookUrl} hiddenText="Click to copy the address" />
```

After a click, the box turns green for one second. If the browser does not allow copying, it turns red. To decide this yourself, set `state`.

## Examples

### basic: States
