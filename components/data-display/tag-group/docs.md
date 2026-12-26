A Tag Group draws several [Tags](/components/tag) and moves them to the next line when they do not fit. Use it for filters, or for a list of people or games that can be made shorter.

## Selecting and Removing

Tags are plain labels at first. They can be selected when you set `value`, `defaultValue`, `multiple` or `onSelect`, and removed when you set `removable`. Without `value`, the group keeps the selection itself and tells you about it in `onSelect`.

```tsx
<TagGroup
  aria-label="Games you like"
  tags={[{ label: 'Racing' }, { label: 'Puzzle' }]}
  multiple
  onSelect={(ids) => save(ids)}
/>
```

- Without `multiple`, a new selection replaces the old one. A click on the selected tag removes the selection
- The arrow keys move between tags
- With `removable`, Delete and Backspace remove the tag. If it is selected, all selected tags are removed

## Examples

### basic: Select and Remove
