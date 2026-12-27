A Container groups the parts of an app's message in one box, with a color on its left edge if you want. It is the newer way for an app to send a card. The older one is an [Embed](/components/embed).

Place it in a [Message](/components/message). Containers in the same message stretch to the width of the widest component, up to 600 pixels.

## What Goes Inside

- [Text Display](/components/text-display) for text
- [Section](/components/section) for text with a button or a picture beside it
- [Media Gallery](/components/media-gallery) for pictures and videos
- [Component File](/components/component-file) for a file
- [App Select](/components/app-select) for a list to choose from
- [Action Row](/components/action-row) for buttons
- [App Overflow Menu](/components/app-overflow-menu) for actions in a menu
- [Collapsible](/components/collapsible) for parts that open and close
- [Separator](/components/separator) for a line or space between them

```tsx
<Container accentColor="#5865f2">
  <TextDisplay>{'### Game Night\nFriday at 8 PM'}</TextDisplay>
  <Separator />
  <ActionRow>
    <Button size="sm">Join</Button>
  </ActionRow>
</Container>
```

The Container sets the space between its children, and its text is smaller than in a message. Without children, it draws nothing. Discord allows up to 40 components in one message.

## Examples

### settings: Settings of an App

### media: Pictures and an Accent Color

A Section with a Thumbnail, and a Media Gallery with five pictures.
