A Message Search is the box at the right of a [Channel Header](/components/channel-header) that searches the messages of a server or conversation. For a plain search field, use a [Search Bar](/components/search-bar).

The suggestions under it are its children. They are drawn for as long as you pass them, so pass them only while the search is open.

```tsx
<MessageSearch placeholder="Search Game Night">
  <MessageSearchPopout>
    <MessageSearchGroup label="Filters">
      <MessageSearchItem icon="user" label="From a specific user" subtext={{ name: 'from', answer: 'user' }} />
    </MessageSearchGroup>
  </MessageSearchPopout>
</MessageSearch>
```

## Text and Filters

The box keeps its own text. Set the first one with `defaultValue`, and read it in `onChange`. It takes no `value`.

You keep the `filters`. A filter without an `answer` is one the person is still writing, such as `from:`. The cross empties the text and then calls `onClear`, where you empty the filters.

## Suggestions

What you set on a MessageSearchItem depends on the row.

| Row | Fields |
|---|---|
| A filter to choose | `icon`, `label`, and a filter as `subtext` |
| A person | `avatar`, `label` for the name, `subtext` for the username |
| An earlier search | `icon="magnifying-glass"`, `label`, and `filter` if it had one |

## Examples

### basic: Open Search

### filters: Filters

An empty box, one with two filters and a text, and one that waits for the name of a person.
