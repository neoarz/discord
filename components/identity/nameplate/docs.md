A Nameplate is a decoration people buy in Discord's shop. It lies behind a whole row. [Member List](/components/member-list), [Direct Message List](/components/direct-message-list) and [User Panel](/components/user-panel) draw it for you when you pass them a `nameplate`.

## Your Own Row

A Nameplate fills its parent and lies behind the other content. The parent must have the classes `relative` and `isolate`, or the nameplate ends up in the wrong place or out of sight.

```tsx
import twilight from 'discord/assets/nameplates/twilight';
import twilightMoving from 'discord/assets/nameplates/twilight-moving';

<div className="relative isolate flex h-[42px] items-center gap-3 rounded-[8px] px-2">
  <Nameplate color="cobalt" image={twilight} movingImage={twilightMoving} hovered={hovered} />
  <Avatar src="/avatars/neo.webp" />
  neo
</div>
```

It takes the round corners of the parent. In your own row, set `hovered` on pointer enter and clear it on leave.

The nameplates of Discord come twice: `discord/assets/nameplates/twilight` stands still and `discord/assets/nameplates/twilight-moving` moves. In its lists, Discord only moves the row you point at or have open.

## Nameplate Types

| Type | Used in |
|---|---|
| `list` | The member list |
| `direct-message` | The list of direct messages |
| `profile` | A profile |
| `account` | The user panel |
| `preview` | A square of 42 pixels in a list of purchases |

## Nameplate Colors

| Name | Dark themes | Light theme |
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

The color is drawn faintly, and strongest at the right end.

## Examples

### basic: Rows With a Nameplate

### preview: Small Previews
