A Server Tag shows which server someone chose to represent. It stands after the name in a [Message](/components/message), in a [Direct Message List](/components/direct-message-list) and on a [User Profile](/components/user-profile).

In a message, pass it as `userTag`:

```tsx
<Message user={neo} time="11:36 AM" userTag={<ServerTag name="GAME" badge="leaf" onClick={openServer} />} content="Ready when you are" />
```

With `onClick`, the tag is a button and changes its color under the pointer. In Discord that is so in messages and on profiles, but not in lists.

The example "Every Badge" shows the badges a server can pick, each with its name.

## Badge Colors

A server also picks the colors of its badge. Give `badgeColors` one color, or two for a badge with a second color. The lighter and darker shades are made from them, the same way Discord does it. These are the pairs Discord offers:

| First color | Second color |
|---|---|
| `#ff1c90` | `#ff7fc0` |
| `#ff8f1c` | `#ffae77` |
| `#eebe1a` | `#fffc7f` |
| `#32a070` | `#57b59e` |
| `#32839a` | `#71c2d9` |
| `#8a43ff` | `#bd95ff` |
| `#9b3fe5` | `#cc8dff` |
| `#942e8f` | `#d46cb5` |
| `#d14242` | `#ff8989` |
| `#814300` | `#a88a6c` |
| `#717224` | `#c3c3c3` |
| `#5d1d47` | `#c58fbb` |
| `#222222` | `#cccccc` |

## Examples

### basic: Sizes and a Muted Tag

### badges: Every Badge

### colors: Your Own Colors
