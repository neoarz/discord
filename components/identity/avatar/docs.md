An Avatar stands beside a name, a message or an activity. Many components draw one for you from a `user`, such as [Message](/components/message), [Member List](/components/member-list) and [User Panel](/components/user-panel).

For the picture of a server, use a [Server Icon](/components/server-icon). For several people at once, use an [Avatar Pile](/components/avatar-pile).

## Avatar Status Values

| Name | Drawn as |
|---|---|
| `online` | A green dot, a phone with `mobile` or a headset with `vr` |
| `idle` | A yellow moon |
| `dnd` | A red dot with a bar, for Do Not Disturb |
| `offline` | A gray ring |
| `streaming` | A purple dot with a play sign |

The dot is cut out of the picture, so it looks right on any background.

## The Dot Alone

`AvatarStatus` draws only the dot, for example in a menu where people choose their status.

```tsx
import { AvatarStatus } from '@/components/discord/avatar';

<AvatarStatus status="idle" size={10} />
```

## Examples

### status: Status

### activity: Streaming, Phone, VR, Typing and Speaking

A green ring is for someone who talks, a blurple one for someone who plays a sound of the soundboard.

### decoration: Decorations

The decoration is larger than the picture, so leave some space around the avatar.
