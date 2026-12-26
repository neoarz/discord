Discord shows an Unread Bar at the top or bottom of the channels, depending on where the new messages are. Use `onClick` to scroll to them.

Place it inside a [Channel List](/components/channel-list), or any other box with `position: relative`. It stays at the edge of that box while the content scrolls in an element beside it.

```tsx
<ChannelList>
  <ChannelListItem name="general" />
  <UnreadBar type="mentions" side="bottom" count={3} />
</ChannelList>
```

A Channel List with a `serverName` has its name at the top, where a bar with `side="top"` would cover it. Put the channels and the bar in a `<div className="relative">` of their own there.

## Text

The bar writes its text from `type` and `count`.

| Type | Text |
|---|---|
| `unread` | New Unreads, with an arrow |
| `mentions` | 3 New Mentions |
| `voice` | 3 in Voice, with up to four pictures from `users` |

## Examples

### basic: Unread, Mentions and Voice
