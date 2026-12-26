A Tag Input collects a list of words. Discord uses it in AutoMod, for the words and patterns a server does not allow.

To let people pick from words you already have, use a [Combobox](/components/combobox) with `multiple`.

## Adding and Removing Words

- Enter, Tab or leaving the box turns the typed text into a word
- Pasted text with several lines becomes one word for each line
- Backspace in the empty field removes the last word

It does not check the words. Look at them in `onChange` and put the ones you do not allow in `invalidValues`.

```tsx
const [words, setWords] = useState<readonly string[]>([]);
<TagInput
  aria-label="Blocked words"
  value={words}
  invalidValues={words.filter((word) => word.length < 3)}
  onChange={setWords}
/>
```

## Examples

### basic: Empty and With an Error
