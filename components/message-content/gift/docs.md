A Gift is the card under a gift link, for Nitro or a game. Place it inside a [Message](/components/message).

## Button States

Accept is disabled for games in your library, claimed gifts, unverified accounts and gifts with `redeemable={false}`. Expired gifts cannot be redeemed. Two other actions are available:

- `launchable`, for a game you accepted and can play before the link expires
- `own`, for a gift you sent that is `expired`. The button then always says Gift Inventory

## Direction

Leave out `horizontal` to let the card choose. In a wide message, the picture moves from the top to the right. Set it to `true` or `false` when a screenshot has to look the same at every width.

## Examples

### basic: Open and Expired

### states: Copies, Unverified and Loading

`GiftLoading` is the empty card before Discord knows what the gift is.

### horizontal: Wide

A gift that someone else claimed, and a game you accepted.
