In Discord, a click on a card opens the profile of the game. Use `onClick` for that.

There are three cards:

- `GameCard` is a cover with the name under it, 168 pixels wide
- `GameCard` with a `rank` is for a list of trending games, 180 pixels wide, with the `rank` and `genres` on the cover while you point at it
- `GameCardRecent` is a wide card for a game you played before, with a line of text and the latest news

Draw a GameCardSkeleton for each card while the games load. Its `type` is `cover`, `ranked` or `recent`, in the same order.

## Missing Covers

When `image` is missing or does not load, the card draws `iconUrl`. When that fails too, it writes the name on a purple cover, with the `releaseYear` if you set one.

## Examples

### basic: Covers

### jump-back-in: Jump Back In

Games you played before: one with news, one that is hovered, and one that is loading.
