A Radio is one of several choices, of which only one can be picked. For a list, use a [Radio Group](/components/radio-group), which connects its radio buttons for you.

Its children are the label. Without a label, give it an `aria-label`.

## Grouping

It is a normal radio input. Give all choices of one question the same `name`, or people can pick several at once.

```tsx
<Radio name="notifications" value="all" defaultChecked>All Messages</Radio>
<Radio name="notifications" value="mentions">Only @mentions</Radio>
```

## Examples

### states: States
