An Emoji Select shows which emoji belongs to something, such as a sound, a forum tag or a channel name. While you point at the gray face of an empty one, it turns into a random colored one.

It does not open a picker by itself. Show an [Emoji Picker](/components/emoji-picker) in `onClick`, then set `emoji` to what was picked.

```tsx
<EmojiSelect variant="field" emoji={emoji} onClick={openPicker} onRemove={() => setEmoji(undefined)} />
```

Use `button` beside a [Text Input](/components/text-input), and `field` where it stands alone.

## Examples

### basic: Buttons and Fields
