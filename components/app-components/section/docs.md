Apps use a Section for a line with its own button, such as a setting with "Edit", or for a title with a cover.

Place it in a [Message](/components/message), a [Container](/components/container) or a [Collapsible](/components/collapsible). In a Message, it is as wide as its text and what stands beside it, up to 600 pixels. In a Container it fills the width.

Set `error` to show a failed interaction below the section.

## Beside the Text

The `accessory` goes on the right: one [Button](/components/button) with `size="sm"`, one [App Overflow Menu](/components/app-overflow-menu), or one [Thumbnail](/components/thumbnail). When the text is taller than the accessory, it flows around it. The `leading` field takes a second Thumbnail, on the left.

```tsx
<Section accessory={<Button variant="secondary" size="sm">Edit</Button>}>
  {'**Kicks:** Remove staff roles\n-# On the first kick'}
</Section>
```

Do not add a [Text Display](/components/text-display) yourself. The Section draws one for its text, or one for each text in a list. Discord allows up to three.

In Discord, a Section always has an accessory. For text alone, use a Text Display.

## Examples

### basic: Text With a Button
