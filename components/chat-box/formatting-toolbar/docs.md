Discord shows a Formatting Toolbar above text you select in the message box, and on top of larger text boxes.

Use `type="floating"` above selected text, and place it yourself: a small arrow in the middle points down. Use `type="inline"` directly above a text box.

## Changing the Text

The toolbar does not change any text. `onSelect` gives you the name of the style, and `selected` says which buttons look pressed.

```tsx
<FormattingToolbar selected={['bold']} onSelect={(style) => toggleStyle(style)} />
```

## Style Names

Use these names in `selected` and `excluded`. The buttons always have this order.

| Name | Button |
|---|---|
| `bold` | Bold |
| `italic` | Italic |
| `underline` | Underline |
| `strikethrough` | Strikethrough |
| `quote` | Quote |
| `code` | Code |
| `spoiler` | Spoiler |

## Examples

### basic: Floating and Inline
