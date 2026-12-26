A Channel Icon stands before the name of a channel. The [Channel List](/components/channel-list) already draws it for you. Use it on its own where you write the name of a channel yourself.

It takes the gray of channel icons. Set a text color in `className` to change it.

## Channel Icon Types

| Type | Used for |
|---|---|
| `text` | A text channel |
| `voice` | A voice channel |
| `voice-video` | A voice channel where someone has their camera on |
| `screen-share` | A voice channel where someone shares their screen |
| `announcements` | An announcement channel |
| `stage` | A stage channel |
| `forum` | A forum channel |
| `media` | A media channel |
| `game-invites` | A forum channel for game invites |
| `app` | An app channel |
| `thread` | A thread |
| `media-thread` | A thread in a media channel |
| `post` | A post in a forum |
| `rules` | The rules channel of a server |
| `reports` | The channel where moderators get reports |
| `linked` | A text channel that is linked to a game |
| `store` | A store channel |
| `directory` | The channel of a student hub that lists its servers |
| `category` | A category |
| `guide` | The Server Guide |
| `browse` | Channels & Roles, where members pick their channels |
| `direct-message` | A direct message or group |

## States

Only one state is drawn at a time. If you set several, the first of these wins: `ageRestricted`, `spoiler`, `locked`, `private`. A private thread always shows its lock, also when it is age-restricted.

Not every type has a drawing for every state. A type without one keeps its normal icon.

## Examples

### basic: All Types
