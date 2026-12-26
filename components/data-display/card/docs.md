A Card is a colored box with round corners. Discord uses it on settings pages, such as those for subscriptions, connections and AutoMod rules.

It has no space around its content, so add some with `className`. Links inside it get the right color by themselves.

```tsx
<Card variant="warning" className="p-4">This invite expires tomorrow</Card>
```

For a message with an icon, use an [Inline Notice](/components/inline-notice).

## Card Variants

| Name | Used for |
|---|---|
| `primary` | Normal content, on a gray box |
| `success` | Something that is all right, with green text |
| `warning` | Something to look at soon, with yellow text |
| `danger` | Something that went wrong, with red text |
| `brand` | An offer that should stand out, on the blue of Discord |
| `outline` | Normal content without a background or border |

## Examples

### basic: Variants
