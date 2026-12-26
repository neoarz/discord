A Message Preview shows the last message of a conversation in small gray text. Use it in a list of conversations, below the name of the person or group.

The text is Discord Markdown on a single line, so bold text and spoilers still work. Links are plain text, because the whole row is usually a link already. See [Markdown](/components/markdown).

## Calls

For the line of a call, leave out `userName` and set an `icon`. A call that is still going has `variant="positive"`.

```tsx
<MessagePreview userName="neo" content="Are we still playing on **Friday**?" />
<MessagePreview variant="positive" icon="phone-call" content="Ongoing Call" />
```

## Examples

### basic: Conversations
