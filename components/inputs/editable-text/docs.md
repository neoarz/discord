An Editable Text looks like normal text until you point at it. Discord uses it for the note and the name on your profile, and for the name of an emoji. When people should see right away that they can type, use a [Text Input](/components/text-input).

It has the size of its text, and `className` sets another font size.

## Saving

Enter and leaving the field call `onCommit`, if the text has changed. Escape puts the old text back. With `multiline`, Enter makes a new line, so only leaving the field saves.

```tsx
<EditableText aria-label="Note" placeholder="Click to add a note" multiline defaultValue={note} onCommit={saveNote} />
```

## Examples

### basic: States
