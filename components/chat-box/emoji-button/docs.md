An Emoji Button is gray, and turns into a random face in color each time you point at it.

The [Chat Box](/components/chat-box) and the [Message Editor](/components/message-editor) already have one. Use it alone beside your own text box, and set `open` while your [Emoji Picker](/components/emoji-picker) is open.

## With a Picker

```tsx
<EmojiButton open={isOpen} onClick={() => setIsOpen(!isOpen)} />
```

## Examples

### basic: States
