A Text Display is text that an app places between its other components. It understands the same [Markdown](/components/markdown) as a message, with headings, mentions and emoji. Set `webhook` for a webhook message to allow emoji in the words of a link.

Place it in a [Message](/components/message), a [Container](/components/container) or a [Collapsible](/components/collapsible). Its text is smaller in a Container. For text with a button or a picture beside it, use a [Section](/components/section).

Write text with line breaks as a string in braces. JSX would join the lines.

```tsx
<TextDisplay>{'### Weekly event\nVote in <#polls> before **Friday**.'}</TextDisplay>
```

Discord allows up to 4000 characters for all Text Displays of a message together.

`TextDisplayUnsupported` is the note that readers with an old Discord see in place of a component.

## Examples

### basic: Text in a Message

### unsupported-note: Note for an Old Discord
