An Avatar Pile shows who is somewhere, such as the people in a voice channel, in little space. Discord draws one in the [Server List](/components/server-list) and the [Quick Switcher](/components/quick-switcher).

Pass `showNames` for tooltips. The Quick Switcher and Unread Bar use `look="compact"`, with 4 pixels of overlap.

For one person, use an [Avatar](/components/avatar).

## Free Places

Write `empty` in `users` for a place nobody has taken yet, as in a game that waits for players. `unknown` is a person whose name you do not know.

```tsx
<AvatarPile users={[neo, sam, 'empty', 'empty']} />
```

## The Number at the End

The last circle holds a number when there are more people than pictures.

| Set | The number |
|---|---|
| Only `users`, with more people than `max` | How many are hidden, up to `+99` |
| `count` below `max` | How many are missing from `users`, such as `+2` |
| `count` of `max` or more | `max` with a plus sign, such as `4+` |

At `max={0}` only the count is drawn. With exactly `max` people in `users`, all of them are drawn. A higher `count` then adds the number as one more circle.

<Info>
The names of the `users` must be different. They are used as keys.
</Info>

## Examples

### basic: Sizes and Numbers

### places: Free Places and Unknown People

The last one has `overlay` set, for a pile on top of a picture.
