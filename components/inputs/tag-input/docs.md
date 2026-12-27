A Tag Input collects a list of short texts, each on its own line. Discord uses it in AutoMod, for the regular expressions that a server does not allow. A list of plain words is a [Text Area](/components/text-area) there.

To let people pick from words you already have, use a [Combobox](/components/combobox) with `multiple`.

## Adding and Removing Words

- Enter, Tab or leaving the box turns the typed text into a word
- Pasted text with several lines becomes one word for each line
- Backspace in the empty field brings the last word back for editing
- Click a word to edit it. `onChange` gets every letter. Enter, Tab or a click elsewhere ends the edit, and an empty word is removed
- Hold Command or Control to select words, or press Command or Control with A to select them all. Backspace removes the selection and Escape clears it
- Use Command or Control with Z to undo and Y to redo

The counter shows `maxValues` without discarding extra words. Use `errors` to highlight a range and explain a problem. Look at them in `onChange` and put the ones you do not allow in `invalidValues`.

```tsx
const [words, setWords] = useState<readonly string[]>([]);
<TagInput
  aria-label="Regex patterns"
  maxValues={10}
  value={words}
  invalidValues={words.filter((word) => !isPattern(word))}
  onChange={setWords}
/>
```

## Examples

### basic: Empty and With an Error
