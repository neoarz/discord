A Member List is the column at the right of a chat, with everyone who can see the channel. Members stand under a role that has its own group, or under Online or Offline.

Place a MemberListGroup for each role inside it, and a MemberListItem for each member inside the group. The arrow keys move the focus from member to member. A click, Enter or Space calls `onClick`.

```tsx
<MemberList>
  <MemberListGroup name="Moderators" count={1}>
    <MemberListItem user={sam} owner activity="Minecraft" activityIcon="game-controller" />
  </MemberListGroup>
</MemberList>
```

`MemberListSkeleton` stands in for the groups until the members have loaded. Discord draws them in almost the color of the list, so they are hard to see. In light and onyx the two colors are the same.

## Name Colors

The `color` of `user` is the color of a role. Give it two or three colors for a gradient. In a server, only the font of `user.nameStyle` is used. Set `group` on a MemberListItem in a group conversation to show the full name effect and label its crown Group Owner. See [Display Name](/components/display-name).

```tsx
<MemberListItem user={{ ...alex, color: ['#ff9966', '#c65bcf'] }} />
```

## Member List Item Nameplate Colors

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

### basic: Groups

### states: States

Selected and hovered rows, a nameplate, a gradient name, and a member who cannot see the channel.

### loading: Loading

Always drawn in dark, where the rows are easiest to see. In light and onyx they have the color of the list.
