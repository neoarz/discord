A Combobox is a [Select](/components/select) with a text field, for lists that are too long to look through: channels, roles, members, games. For a few options, use a Select.

It takes the same options. With `multiple`, each choice is a tag in the box, and Backspace in the empty field focuses the last one. Use the arrow keys to move between tags. Delete or Backspace removes a focused tag. Disabled tags are skipped.

## Search Results

It looks for the typed text in the `label` of each option. The best matches come first, but options stay in their `group`. The first letters of words and letters with others between them match too, so `gn` finds Game Night.

To load options while someone types, set `loading` and change `options` in `onQueryChange`. What you load is filtered by the typed text as well.

```tsx
<Combobox options={members} loading={isLoading} onQueryChange={loadMembers} />
```

## Examples

### basic: Closed, Filtered and Empty
