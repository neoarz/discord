Message Actions sits over the top right corner of a message. Pass it to `actions` of a [Message](/components/message), which shows it while you point at the message.

## Buttons in the Bar

Fill it with `MessageAction` buttons. A `MessageActionSeparator` is the line between the quick reactions and the other buttons.

```tsx
<Message
  user={neo}
  time="11:31 AM"
  content="who brings the snacks?"
  actions={
    <MessageActions>
      <MessageAction label=":fire:" hint="Click to react" emoji="🔥" />
      <MessageActionSeparator />
      <MessageAction label="Reply" icon="arrow-angle-left-up" />
      <MessageAction label="More" icon="more-horizontal" />
    </MessageActions>
  }
/>
```

For a screenshot, set `hovered` on the Message to show the bar, and on one MessageAction to show its tooltip.

## Quick Reactions

A quick reaction has an `emoji` in place of an `icon`. Write its name with colons in `label`, and use `hint` for the second line of the tooltip. When you already reacted, set `selected` and change the hint to `Click to remove`.

## Holding Shift

Discord replaces the bar with more buttons while you hold Shift, as you can try in the first example. Put those in `shiftActions`, inside a fragment. Without it, Shift changes nothing.

## Examples

### hover: Message Bar

### shift: Buttons With Shift Held

### failed: Message That Failed

A message with `state="failed"` needs other buttons, here Retry and Delete.
