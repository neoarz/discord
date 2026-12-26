A Display Name is the name people see in chat, in a [Member List](/components/member-list) and on a [User Profile](/components/user-profile). It takes its size and weight from the text around it.

Use `roleColor` for the color a server gives the name, or `effect` and `colors` for a Nitro style. With an `effect`, the role color is not drawn.

## Display Name Effects

| Name | Looks like | Colors | Moves with `animated` |
|---|---|---|---|
| `solid` | One color | 1 | No |
| `gradient` | Two colors from the top left to the bottom right | 2 | No |
| `neon` | White letters with a glow | 1 | Yes |
| `toon` | Shiny letters with a dark outline | 1 | Yes |
| `pop` | White letters with a dark outline and a colored shadow | 1 | Yes |
| `prism` | A row of colors that repeats | 5 | Yes |
| `gummy` | Every letter in the next color | 4 | Yes |

These are the numbers of colors Discord uses. Without `colors`, it has the ones Discord starts with.

## Display Name Fonts

Set `font` for one of the fonts that come with Nitro. It works with and without an `effect`.

| Name | Looks like |
|---|---|
| `tempo` | A strong slab serif |
| `sakura` | Round and heavy letters |
| `jellybean` | Playful brush letters |
| `modern` | Wide geometric letters |
| `medieval` | Old hand lettering |
| `8bit` | Pixels, as in old games |
| `vampyre` | Sharp gothic letters |
| `monkey-bars` | Neat handwriting |
| `mainframe` | Square letters of a computer |
| `headbang` | The logo of a metal band |
| `journal` | Quick handwriting |

## On a Person

Put the style in the `nameStyle` of a user, and every place that writes the name draws it: a [Message](/components/message), a [Member List](/components/member-list), a [User Profile](/components/user-profile) and more. A `color` with two or three colors makes a role gradient there.

```tsx
const neo = {
  name: 'neo',
  avatar: '/avatars/neo.webp',
  nameStyle: { font: 'sakura', effect: 'gradient', colors: ['#ff4cd2', '#5865f2'] },
};
```

## Readable Colors

Discord makes the colors of an `effect` lighter or darker until they can be read on the theme. This also happens here, but only for colors written as `#rrggbb`. The colors in `roleColor` are drawn as they are, except that a gradient is a little darker in the light theme.

## Examples

### basic: Role Colors

### effects: Nitro Styles

The last name has `animated` set.

### fonts: Nitro Fonts
