A Paginator stands under a long list and goes through its pages, as in the members and bans of a server.

It only draws the numbers. Show the right part of your list when `onSelect` is called.

## Gaps

When there are more pages than `maxVisible`, some numbers become a gap. A click on a gap turns it into a field: type a number and press Enter to go to that page. The first and last page stay in view, so people can always go back to them.

Set `openEnded` when the end of the list is not worth a jump. The last number is then left out while there is a gap before it.

Use `disableJump` for gaps that only show dots. Discord’s server member list uses it with `openEnded` and `maxVisible={7}`.

## Examples

### basic: Few and Many Pages
