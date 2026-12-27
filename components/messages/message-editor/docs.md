A Message Editor takes the place of your message when you choose Edit. Pass it to `editor` of a [Message](/components/message), and the text is no longer drawn.

## Saving and Canceling

The box keeps what you type itself. It starts with `defaultValue`, and you get the new text from `onSubmit`. It does not close itself, so stop passing `editor` when `onSubmit`, `onCancel` or `onDelete` is called.

```tsx
<Message
  user={neo}
  time="8:12 PM"
  content={text}
  editor={isEditing && (
    <MessageEditor
      defaultValue={text}
      onCancel={() => setIsEditing(false)}
      onSubmit={(content) => {
        setText(content);
        setIsEditing(false);
      }}
    />
  )}
/>
```

Set `hasNonTextContent` when attachments, stickers or components will remain. Saving an empty caption then calls `onSubmit` with an empty string.

## Keys

| Key | Effect |
|---|---|
| Enter | Calls `onSubmit`, or `onDelete` when there is no content left |
| Shift and Enter | Starts a new line |
| Escape | Calls `onCancel` |

## Examples

### basic: Editing a Message

### error: Error

The red edge goes away while you point at the box or type in it.
