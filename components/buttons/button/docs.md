A Button starts an action. Use it for the buttons in Discord's own windows, and for the ones apps add to their messages.

In a message, place buttons inside an [Action Row](/components/action-row) and use `size="sm"`. In a [Modal](/components/modal) or on a settings page, use `md`.

## Button Variants

| Name | Used for |
|---|---|
| `primary` | The most important action in a group |
| `secondary` | Every other action, such as Cancel |
| `success` | An action that connects or confirms, such as Join Voice |
| `danger` | An action that cannot be undone, such as Delete Server |
| `danger-secondary` | A quieter `danger`, with red text on gray |
| `overlay-primary` | The most important action on top of a picture or video |
| `overlay-secondary` | Every other action on top of a picture or video |
| `color-mix` | An action on a colored background, such as the close button of a popover. It has no background until you point at it, and then takes the color of what is behind it |
| `expressive` | Nitro offers; it has a colored glow |
| `link` | Goes to a website; an arrow is added after the text |

Use one `primary` button per group. If all actions matter equally, make them all `secondary`.

## Icon Buttons

Leave out the text and set `icon` to get a square button. Always give it a `label`: it is shown as a tooltip and read by screen readers.

```tsx
<Button icon="settings" label="Settings" />
```

- Without a `variant` it has no background until you point at it
- Use `aria-label` in place of `label` when you do not want the tooltip

## Examples

### variants: Variants

### more-variants: More Variants

The variants for special places: over pictures, for Nitro, and for links.

### sizes: Sizes

Text and icon buttons. From the top: `xs`, `sm` and `md`.
