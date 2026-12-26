A Direct Message List is the column Discord shows in place of the channels when no server is open. It holds your conversations with people and groups.

Its first child is the button of the [Quick Switcher](/components/quick-switcher). The arrow keys move the focus through the links and conversations.

```tsx
<DirectMessageList>
  <QuickSwitcherButton />
  <DirectMessageListLink icon="friends" label="Friends" />
  <DirectMessageListSeparator />
  <DirectMessageListHeader />
  <DirectMessageListItem user={neo} status="online" />
  <DirectMessageListGroup name="Movie club" users={[sam, neo]} memberCount={5} />
</DirectMessageList>
```

Use a DirectMessageListItem for one person and a DirectMessageListGroup for a group. When there are no conversations, place a `DirectMessageListEmpty` under the heading. It draws faded rows and has no fields.

## What Stands at the Right

`mentionCount` and `mark` are drawn at the right of a row. While you point at the row, a cross takes their place. It calls `onClose`, where you close the conversation or leave the group. With `onWave`, a Wave button is drawn there all the time and there is no cross.

## Direct Message List Item Nameplate Colors

The color fades in from the left, behind the picture of the [Nameplate](/components/nameplate).

| Color | In dark themes | In the light theme |
|---|---|---|
| `crimson` | `#900007` | `#e7040f` |
| `berry` | `#893a99` | `#b11fcf` |
| `sky` | `#0080b7` | `#56ccff` |
| `teal` | `#086460` | `#7deed7` |
| `forest` | `#2d5401` | `#6aa624` |
| `bubble-gum` | `#dc3e97` | `#f957b3` |
| `violet` | `#730bc8` | `#972fed` |
| `cobalt` | `#0131c2` | `#4278ff` |
| `clover` | `#047b20` | `#63cd5a` |
| `lemon` | `#f6cd12` | `#fed400` |
| `white` | `#ffffff` | `#ffffff` |
| `black` | `#000000` | `#000000` |

## Examples

### basic: Conversations

### states: States

Muted, blocked and typing conversations, nameplates, the Wave button and a message from Discord.
