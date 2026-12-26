A Popover points at a button and explains something new, with a title, a text and buttons. Discord also uses it for tours with several steps.

It draws the box and its arrow where you put it. Several children become separate lines of text.

## Place It Beside a Button

Use the Popover as the `content` of a [Popout](/components/popout), and give both the same `side` and `align`. Keep it open with `open`, and close it in `onClose` and with your own buttons.

```tsx
<Popout open={open} side="top" align="center" content={
  <Popover side="top" align="center" title="Start an activity" onClose={() => setOpen(false)}>
    Play a game together without leaving the call.
  </Popover>
}>
  <Button icon="game-controller" aria-label="Start an Activity" />
</Popout>
```

The arrow does not turn when the Popout moves to the other side because there is too little room.

## Examples

### basic: With and Without a Picture

### coachmark: Tour

A box above its button. Next goes to the second step.
