A Channel Tab Bar keeps several channels, people and pages open in one window, as a browser does.

Place it in the `tabs` field of a [Title Bar](/components/title-bar) with `size="lg"`. Its children are `ChannelTabBarTab`.

```tsx
<TitleBar
  size="lg"
  history={<TitleBarHistory onSearch={openSearch} />}
  tabs={
    <ChannelTabBar onAdd={addTab}>
      <ChannelTabBarTab name="general" serverName="Game Night" type="text" selected />
      <ChannelTabBarTab name="Friends" icon="friends" />
    </ChannelTabBar>
  }
/>
```

## What a Tab Shows

Set the fields that fit what the tab opens:

| Tab | Fields |
|---|---|
| A channel | `serverName`, `iconUrl` and `type` |
| A person or group | `avatar` |
| A page, such as Friends | `icon` |

A tab has room for one thing at its end. Mentions come first, then `typing`, then `unread`, then `duration`. The selected tab only shows `duration`. While you point at a tab, a button takes this place: "Close Tab", which calls `onClose`, or "Tab actions" in a `pinned` tab, which calls `onMore`. A middle click calls `onClose` even on a pinned tab. The only tab cannot be closed.

The tooltips name the shortcuts for a new tab and for closing one. The component does not listen for these keys.

## Channel Tab Bar Tab Types

Every value draws an icon before the name. These are the same as in [Channel Icon](/components/channel-icon).

| Name | Icon for |
|---|---|
| `text` | A text channel |
| `voice` | A voice channel |
| `voice-video` | A voice channel, with a camera |
| `screen-share` | A shared screen |
| `announcements` | An announcement channel |
| `stage` | A stage |
| `forum` | A forum |
| `media` | A media channel, with a picture |
| `game-invites` | A channel for game invites |
| `app` | A channel of an app |
| `thread` | A thread |
| `media-thread` | A thread in a media channel |
| `post` | A post, with a chat bubble |
| `rules` | The rules, with a book |
| `reports` | Reports, with a flag |
| `linked` | A linked channel, with a game controller |
| `store` | A store, with a price tag |
| `directory` | A directory of servers |
| `category` | A category, with a folder |
| `guide` | The guide of a server, with a sign post |
| `browse` | The page to browse channels |
| `direct-message` | A direct message, with an at sign |

## Examples

### basic: Open Tabs

### states: Pinned, Unread, Typing, Voice and Hovered
