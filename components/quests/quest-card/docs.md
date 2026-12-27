A Quest Card shows one quest with its picture, its reward and its buttons. Discord lists them on the Quests page.

It fills the width of its parent and is at least 336 pixels wide. Place several in a grid. For a quest in a message, use a [Quest Embed](/components/quest-embed). For the one above the user panel, use a [Quest Bar](/components/quest-bar).

## Quest Card States

| State | Button | Reward |
|---|---|---|
| `available` | "Accept Quest" | The picture alone |
| `accepted` | "Quest Accepted", which cannot be clicked | A ring with your `progress` |
| `completed` | "Claim Reward" | A full ring |
| `claimed` | "View Reward" | A full ring |

A `buttonLabel` takes the place of these texts. It also makes the button of an accepted quest clickable, for a task such as "Watch 30s".

With `linkLabel`, there is a second button before it, which calls `onLinkClick`. An accepted quest without a `buttonLabel` then shows only that one.

## More Orbs

`bonus` draws a pill after the reward. It says "Unlock 1.2x", or with `nitro` only "1.2x" while the card glows. With `xboxGamePass` the pill is blue, with no wheel or glow. A click on it calls `onAction` with `bonus`.

## Examples

### basic: All States

### bonus: With and Without Nitro

### problems: Progress Problems

An `error` with a button for the details, and a `hint`. Set `progressing` while the quest is making progress to hide both. A saved percentage alone keeps the message visible. A finished quest hides it.
