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

Set `aria-label` to the name of the person, and the avatar adds their status for screen readers. Without it they skip the picture. It becomes a button when you pass `onClick`.

## The Dot Alone

`AvatarStatus` draws only the dot, for example in a menu where people choose their status.

```tsx
import { AvatarStatus } from 'discord/avatar';

<AvatarStatus status="idle" size={10} />
```

## Examples

### status: Status

### activity: Streaming, Phone, VR, Typing and Speaking

A green ring is for someone who talks, a blurple one for someone who plays a sound of the soundboard.

### decoration: Decorations

The decoration is larger than the picture, so leave some space around the avatar.

The decorations of Discord come twice: `discord/assets/decorations/fox-hat` stands still and `discord/assets/decorations/fox-hat-moving` moves. Set `user.decoration` to the still picture and `user.movingDecoration` to the moving one for lists and messages.
