A Server List is the narrow column at the left edge of Discord. It starts with the button for direct messages, followed by your servers and folders.

Place it beside a [Channel List](/components/channel-list). Use Up and Down to move between icons. Right opens a folder. Left goes back to its header or closes it. In a short list, click New to scroll to a mention above or below.

```tsx
<ServerList>
  <ServerListButton icon="clyde" label="Direct Messages" />
  <ServerListItem name="neo" round src="/avatars/neo.webp" mentionCount={2} unread />
  <ServerListSeparator />
  <ServerListItem name="Game Night" src="/images/servers/game-night.webp" selected />
  <ServerListFolder name="School" servers={[{ name: 'Study' }, { name: 'Art' }]} />
  <ServerListButton icon="circle-plus" label="Add a Server" />
</ServerList>
```

A person with an unread message stands above the separator. Set `round` for their picture.

## Folders

A folder opens and closes by itself. Use `defaultOpen` to start with it open.

Give it `servers` for the small icons. They are also the items of the open folder, with only an icon and a name. Pass ServerListItems as children to draw them with `selected`, `unread` or a number.

`mentionCount`, `media`, `selected` and `unread` of the folder are only drawn while it is closed. They are not read from the children, so set them on both.

## Servers You Asked to Join

Discord collects them in a folder with an hourglass. Set `icon` on the folder, and `joinRequest` on each server in it.

```tsx
<ServerListFolder name="Pending Applications" icon="hourglass" servers={[]} defaultOpen>
  <ServerListItem name="Art" src="/images/servers/art-club.webp" joinRequest="pending" />
</ServerListFolder>
```

## Server List Media

| Media | Sign | Going on in a voice channel |
|---|---|---|
| `voice` | A speaker | People talk |
| `video` | A camera | Someone has their camera on |
| `screen` | A screen | Someone shares their screen |
| `stage` | A stage | A stage is live |
| `event` | A calendar | An event is running |
| `activity` | The apps icon | People use an activity together |

## Examples

### basic: Servers

### folders: Open and Closed Folders

Two closed folders and an open one. The first has no name, so its tooltip lists its servers.

### requests: Outages and Requests

At the left: a server that is down, mentions that do not matter much, paused invites, and the tile for servers that are down. At the right: requests to join that are in review, rejected, approved and not finished.
