A Quest Reward is a square. Without an `image`, it shows orbs. `QuestRewardBonus` is the pill for more Orbs with Nitro or Xbox Game Pass. [Quest Card](/components/quest-card) and [Quest Bar](/components/quest-bar) draw it for you.

`QuestRewardCard` is a reward you already have, in the list of claimed quests. While you point at it, a text slides in with the name of the quest and the day you claimed it. It fills the width of its parent, up to 330 pixels.

## Avatar Decorations

When the reward is something you wear, give the card an `avatar`: an [Avatar](/components/avatar) with the decoration. It stands in front of the picture.

```tsx
<QuestRewardCard
  name="Fortnite"
  reward="Fox Hat"
  claimedAt="12/20"
  image="/fortnite.png"
  avatar={<Avatar src="/neo.png" size={120} decoration="/fox-hat.png" />}
/>
```

## Examples

### basic: Reward Pictures and Bonus

### card: Claimed Rewards

The second card is drawn as if the pointer is over it.
