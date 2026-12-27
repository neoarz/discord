Boost Progress has two parts. `BoostProgress` is the bar above the channels of a server. `BoostProgressLevels` is the longer view, with every level and what it gives.

Place the bar at the top of a [Channel List](/components/channel-list).

## Levels

Place a BoostProgressLevel for each level inside BoostProgressLevels, and a BoostProgressPerk for each thing it gives inside the level.

```tsx
<BoostProgressLevels boostCount={10}>
  <BoostProgressLevel level={1} state="reached" />
  <BoostProgressLevel level={2} state="current" progress={3 / 7}>
    <BoostProgressPerk icon="reaction" title="150 Emoji Slots" />
  </BoostProgressLevel>
  <BoostProgressLevel level={3} />
</BoostProgressLevels>
```

Pass `users` to show who boosted the server above Level 1. Pass `boostCount` for the progress tooltips.

Set the `state` of each level yourself. `progress` is the part of the way to the next level: with 10 Boosts, a server is 3 of the 7 Boosts from Level 2 to Level 3, so it is `3 / 7`.

| Level | Boosts |
|---|---|
| 1 | 2 |
| 2 | 7 |
| 3 | 14 |

## Examples

### basic: Boost Goal

### tiers: Level 2 of 3

A server at Level 2, on its way to Level 3.
