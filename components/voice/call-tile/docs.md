A Call Tile shows one person in a call: their camera, or their avatar on a color. A `CallTileStream` shows a screen that someone shares, and a `CallTileActivity` an activity that people play together.

A tile fills the width of its parent and is always 16:9. Place several in a grid, with [Call Controls](/components/call-controls) below them.

## Icons Before the Name

A person can be muted in more than one way, but only one icon for that is drawn. The first one that is set wins:

- `serverDeafened`
- `serverMuted`
- `deafened`
- `muted`
- `soundboardMuted`

The icons of `blocked`, `ignored` and `platform` are drawn beside it. `serverMuted` is also right for a person you muted yourself: Discord draws the same icon.

## Color

Without `color`, the tile takes the main color of the avatar, as Discord does. It is almost black until the picture has loaded, and stays so for a picture from another site that does not allow reading it.

## Small Tiles

Use `size="sm"` when a tile is up to 220 pixels wide. Some parts also hide when there is no room for them:

- Up to 160 pixels wide, the game and the gift button are hidden
- Up to 124 pixels wide, the avatar is smaller, and the name and the buttons are hidden

## Shared Screens

Until you set `watching`, a stream is dark and has a "Watch Stream" button. A click anywhere on the tile calls `onClick`, so start watching there.

```tsx
<CallTileStream user={neo} image="/screen.png" quality="1080p 60FPS" watching={watching} onClick={() => setWatching(true)} />
```

Set `state` when there is nothing to watch. Use `selected` on the copy of a stream already shown in the main tile. With `reduced`, hover or focus the warning to read the cause and open the help article for its `errorCode`.

| State | What the tile says |
|---|---|
| `ended` | This stream has ended, with a button that calls `onClose` |
| `failed` | Stream failed to start :(, with the `errorCode` and the same button |
| `hidden` | This stream has been hidden, with the button to watch it |
| `console` | Unavailable while connected via console, over the picture |

The Live badge of a stream is also there on its own, as `CallTileLiveBadge`.

## Examples

### basic: People in a Call

### states: Connection, Camera and Sound

People with a bad connection, a camera that stopped or did not start, a game, a sound and someone you blocked.

### stream: Watching a Stream

The first is being watched, with reduced quality. The others are not: one can be watched, and four show why there is no picture.

### activity: Activities

The text gets smaller with the tile.

### small: Small Tiles in a Row
