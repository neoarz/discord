Discord has a Search Bar over its emoji, GIF and sticker pickers and in its settings.

It is a [Text Input](/components/text-input) and takes the same fields, except `icon` and `type`. It only draws the box: filter your list in `onChange`, which the clear button calls too. The accessible name is Search unless you pass `aria-label`.

```tsx
<SearchBar placeholder="Search Roles" onChange={(event) => setQuery(event.currentTarget.value)} />
```

To search the messages of a channel, use the [Message Search](/components/message-search).

## Examples

### basic: Sizes and States
