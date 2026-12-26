A Modal Layer darkens the page and shows a window in the middle of it. Place one [Modal](/components/modal), [Quick Switcher](/components/quick-switcher) or other window inside.

It covers the whole page from anywhere in your code. On a narrow screen, the window fills the screen. When it opens, typing starts in the first text field.

## Open and Close

Keep `open` in your own state. The layer calls `onClose` for Escape and for a click outside the window. The close button belongs to the window, so give `onClose` to both.

```tsx
const [open, setOpen] = useState(false);
const close = () => setOpen(false);
// Later, in what the component returns:
<ModalLayer open={open} onClose={close}>
  <Modal title="Create a channel" onClose={close} />
</ModalLayer>
```

The window stays while `open` is `true`. To keep it open, for example while a form is being sent, leave `open` as it is in `onClose`.

## Examples

### open: Open a Form
