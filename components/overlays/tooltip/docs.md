A Tooltip names or explains an element while you point at it, or reach it with the keyboard. Discord uses it for buttons that are only an icon, and for names that are cut off.

Put one element inside a `Tooltip`. An icon [Button](/components/button) with a `label` already has one.

## Tooltip Parts

| Component | Use it for |
|---|---|
| `Tooltip` | A label that opens while you point at its child |
| `TooltipBubble` | An open bubble that stays where you put it |
| `TooltipContent` | A title, a picture and a text inside one of the others |

```tsx
<Tooltip label={<TooltipContent title="Game Night">You and 3 friends are members</TooltipContent>}>
  <img src="/servers/game-night.png" alt="Game Night" />
</Tooltip>
```

## Names That Are Cut Off

With `whenTruncated`, the tooltip only opens when the text does not fit. The child itself has to cut off the text, for example with the `truncate` class.

```tsx
<Tooltip label={name} whenTruncated>
  <span className="block truncate">{name}</span>
</Tooltip>
```

## Examples

### basic: Bubble

### sides: Sides

These stay open because of `open`. Without it, point at the button.

### looks: Looks

With a shortcut, with a title, with a picture in both sizes, and the compact look.
