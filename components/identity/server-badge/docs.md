A Server Badge stands before the name of a server and tells people that Discord knows it. A tooltip says what it means. A [Server Card](/components/server-card) draws it for you when you set its `badge`.

## Server Badge Types

| Name | Looks like | Tooltip |
|---|---|---|
| `verified` | A green star with a check | Verified |
| `partner` | A blurple star with a handshake | Discord Partner |
| `verified-partner` | A green star with a check | Verified & Partnered |
| `staff` | A gray star with a staff sign, green with a detailed tooltip | Internal Employee (Staff) |
| `hub` | A white hub icon | Student Hub |
| `verified-hub` | A white hub icon | Verified Student Hub |
| `community` | A white star with a house, dark in the light theme | Community Server |
| `discoverable` | A star with a globe | Discoverable Server |

The badge is 16 pixels wide by default. A channel header sets it to 18 and a server list tooltip sets it to 20. Use `size` to set a different width and height.

Set `access` to say in the tooltip who can join, and `boosts` for the level and the number of boosts.

```tsx
<ServerBadge type="community" access="invite" boosts={{ level: 2, count: 9 }} />
```

<Info>
The two hub badges are white, so place them on a dark or colored background.
</Info>

## A Star of Your Own

`ServerBadgeStar` draws only the star, in the text color you give it. Its children are the white sign in the middle.

```tsx
import { Icon } from 'discord/icon';
import { ServerBadgeStar } from 'discord/server-badge';

<ServerBadgeStar aria-label="Verified" className="text-dc-green-360">
  <Icon name="checkmark-small" size={10} />
</ServerBadgeStar>
```

## Examples

### basic: Types
