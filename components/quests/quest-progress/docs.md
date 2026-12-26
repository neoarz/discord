A Quest Progress is a ring that fills up around the reward of a quest. [Quest Card](/components/quest-card) and [Quest Bar](/components/quest-bar) draw one for you once a quest is accepted.

Place a [Quest Reward](/components/quest-reward) with `size="100%"` inside, so that it fills the ring.

```tsx
<QuestProgress value={42} size={76}>
  <QuestReward size="100%" />
</QuestProgress>
```

For progress that is not a quest, use a [Progress Circle](/components/progress-circle).

## Examples

### basic: Rings
