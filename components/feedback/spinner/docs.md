A Spinner fills the time until a page, a picture or an answer is there. It is centered across its parent. Add `h-full` to center it from top to bottom too.

A [Button](/components/button) draws its own when you set `loading`. When you know the layout of what is loading, use a [Skeleton](/components/skeleton).

## Spinner Types

| Name | Looks like |
|---|---|
| `wandering-cubes` | Two cubes that move around each other, for a page that is loading |
| `pulsing-ellipsis` | Three dots, for a button or a list |
| `chasing-dots` | Two dots that turn and change size |
| `spinning-circle` | A ring in three shades, for a picture |
| `spinning-circle-simple` | A ring of one color, for a picture |
| `low-motion` | Three gray dots, for people who want less motion |

The dots of `pulsing-ellipsis` are almost white in every theme, so they cannot be seen on the light one. Give them a text color, as a Button does.

```tsx
<Spinner type="pulsing-ellipsis" className="text-dc-text" />
```

## When It Stands Still

- The animation stops while the window does not have the focus
- For people who want less motion, the dots of `low-motion` replace `wandering-cubes` and `chasing-dots`

## Examples

### basic: Types
