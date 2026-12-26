An Accordion is a row that opens to show more under it. Its children are the content.

Use `filled` for a plain list of rows, and `card` for a setting with a switch, as in the safety settings of a server. The [Settings Category](/components/settings-category) has its own accordion for the "Show Advanced" rows of the user settings.

## Open and Closed

Each Accordion opens and closes by itself, also when others are open. To keep only one open, set `open` and change it in `onToggle`.

```tsx
const [open, setOpen] = useState('events');
<Accordion title="Events" open={open === 'events'} onToggle={(isOpen) => setOpen(isOpen ? 'events' : '')}>
  Every Friday at 8 PM in Lounge.
</Accordion>
```

## Examples

### basic: Filled and Card
