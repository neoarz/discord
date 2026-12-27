An Embed is the card with a colored edge under a message. Apps send them, and Discord makes one when someone posts a link.

Place an Embed inside a [Message](/components/message). Every field is optional, and only what you set is drawn.

## Field Layout

Fields stand below each other. Set `inline` to put them side by side, up to three in a row. A field without `inline` always has a row of its own.

```tsx
fields={[
  { name: 'Status', value: 'Approved', inline: true },
  { name: 'Channel', value: '<#ideas>', inline: true },
  { name: 'Votes', value: '16 for, 2 against' },
]}
```

## Formatting

App embeds use Discord Markdown in the title, description and field values. Link embeds use plain text for the title and description. This is automatic with `provider`, `video` or `player`. Use `plain` to choose it yourself. The names of fields allow less. The author and footer are plain text. See [Markdown](/components/markdown).

## Pictures and Videos

| Field | What it draws |
|---|---|
| `thumbnail` | One small picture in the corner |
| `image` | One large picture below the text |
| `images` | Several large pictures in a grid |
| `player` | Anything that plays, in place of the pictures |

Pass `{ src, description }` in place of a picture URL for screen readers. Set `showAlt` to add the ALT button. Set `onImageClick` to open pictures with a click or the keyboard.

A `video` only draws its buttons over `image`. To play it, listen to `onPlay` and set `player` to a [Video Player](/components/video-player).

## Embed Limits

Nothing here stops you from drawing more, but Discord does not accept an embed above these limits.

| Field | Limit |
|---|---|
| `title` | 256 characters |
| `description` | 4096 characters |
| `fields` | 25 fields |
| `name` of a field | 256 characters |
| `value` of a field | 1024 characters |
| `text` of the footer | 2048 characters |
| `name` of the author | 256 characters |

## Examples

### full: App Embed

### link: Link Embeds

What Discord draws under a link: the name of the website, a title and a picture. With `video`, the picture gets a play button.

### pictures: Several Pictures and a Player

### store-link: Link to a Store

An `EmbedStore` stands under a link to the store of an app.
