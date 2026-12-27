A Channel List is the column with the name of the server and its channels. In Discord it stands between the [Server List](/components/server-list) and the chat.

It holds links, a separator and categories, in this order. A [Boost Progress](/components/boost-progress) bar goes above the links, and an [Unread Bar](/components/unread-bar) floats over the channels.

## Structure

Voice users and threads are not children of their channel. Place them right after it.

```tsx
<ChannelList serverName="Game Night">
  <ChannelListLink icon="calendar" label="Events" count={2} />
  <ChannelListSeparator />
  <ChannelListCategory name="Chat">
    <ChannelListItem name="general" />
    <ChannelListThreads>
      <ChannelListThread name="Snacks for Friday" />
    </ChannelListThreads>
    <ChannelListItem name="Lounge" type="voice" />
    <ChannelListVoiceUser user={neo} speaking />
  </ChannelListCategory>
</ChannelList>
```

A channel, a thread and a voice user call `onClick`. Without it you can also wrap a channel or thread in a link.

The buttons on a channel call `onAction`, and the channel itself is not opened by them:

| Action | Button |
|---|---|
| `chat` | Open Chat, on a voice channel, stage or app channel |
| `invite` | Invite to Channel, or Invite to Voice |
| `edit` | Edit Channel |
| `status` | The status of the voice channel you are in, or "Set a channel status" when it has none |

## Channel List Item Types

| Type | Channel |
|---|---|
| `text` | A normal chat |
| `voice` | A voice channel; people in it are listed below |
| `stage` | A stage, where a few people speak to an audience |
| `forum` | A list of [posts](/components/forum-post) |
| `media` | A forum for pictures and videos |
| `announcements` | News that other servers can follow |
| `rules` | The rules of the server |
| `app` | A channel with the apps icon |
| `store` | A store channel, with a price tag |
| `linked` | A text channel that is linked to a game |

`private`, `spoiler`, `ageRestricted` and `locked` change the icon where Discord has a drawing for it. `rules`, `store` and `linked` have none. The tooltip of the icon says it too, such as "(Limited)" for `private`. When more than one is set, it names only one of them.

## What Stands at the Right

A channel shows one thing at the right. When you set more, the first one in this list is drawn:

- `mentionCount`
- `badge="New"`
- `newCount`
- `userLimit`, with `userCount`
- `badge="Live"`
- `duration`

With `editable`, the buttons take its place while you point at the channel.

## Voice Users

Pass the people in the hidden voice channels to `voiceUsers` on ChannelListCategory to show their pictures when it folds.

`ChannelListVoiceUser` is a person in the voice channel above it. Only `user` is required.

When someone is muted in more than one way, only one microphone is drawn: `localMuted` goes before `serverMuted`, and that before `muted`. `deafened` draws the microphone too.

`ChannelListAudience` is the line below the speakers of a stage, with the number of listeners. `ChannelListUserLimit` is the slanted box with `count` and `limit`. A ChannelListItem draws it for you when you set `userLimit`.

## Examples

### basic: Server Channels

### voice: Voice Channels

The running time of a channel, people with their signs, a limit, and a channel you cannot join.

### voice-states: More People in Voice

The less common signs, someone who is being called, and a stage with its listeners.

### banner: Banner and Threads

A picture behind the name of the server, and threads under a channel.

### notice: Stages and Events

A `ChannelListNotice` goes first inside the Channel List. A stage that is live, an event at a place, and one that starts soon.

### loading: Loading

`ChannelListSkeleton` in place of the channels, without and with a banner.
