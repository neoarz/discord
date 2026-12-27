A Channel Header is the bar at the top of a chat. It shows which channel, person or page is open, with its buttons at the right.

Place ChannelHeaderButtons inside it. They go to the right, and so does a [Message Search](/components/message-search) after them.

```tsx
<ChannelHeader name="general" topic="Talk about anything">
  <ChannelHeaderButton icon="pin" label="Pinned Messages" unread />
  <MessageSearch placeholder="Search Game Night" />
</ChannelHeader>
```

## Kinds of Headers

| Header | Fields |
|---|---|
| A channel | `icon` of the channel, and its `topic` |
| A person | `avatar`, `status` and `activity` |
| A group | `group` with the members, and `avatar` for a custom picture |
| An announcement channel | `icon="announcements"` and `onFollow` |
| A thread | `parentName`, the channel it belongs to |
| A post in a forum | `parentName` with `icon="forum"` |
| A page, such as Friends | `page` with its `icon`, and tabs as `controls` |

A thread gets its own icon before its name. Use `privateThread` for the lock. A post does not.

A click on the name, the topic or the parent channel calls `onAction` with the part that was clicked. Discord opens the channel, its topic or the profile of a person there.

`ChannelHeaderSeparator` draws a thin line between two buttons. It has no fields.

## Examples

### basic: Text Channel

### types: Channel Types

A direct message, a rules channel, a private channel with a long topic, a thread, a forum and a voice channel.
