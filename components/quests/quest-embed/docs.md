A Quest Embed appears in a message when someone sends the link of a quest. `QuestEmbedUnavailable` takes its place when you cannot open that quest.

Place it inside a [Message](/components/message). It is a [Quest Card](/components/quest-card) with a "Learn More" button beside the main one, at most 425 pixels wide.

For an accepted video quest, pass `buttonLabel` and `onClick` to let someone watch or resume. Without an action, the accepted quest shows a disabled "Claim Reward".

## Quests You Cannot Accept

- `endedAt` is for a quest that is over. The main button says "Quest Ended" with the day, and cannot be clicked
- `blocked` is for someone who cannot accept quests for a while. The "Why?" button calls `onClick`

For a quest that cannot be shown at all, use `QuestEmbedUnavailable` with a `reason`:

| Reason | What the text says |
|---|---|
| `region` | The quest is not for you |
| `private` | The quest cannot be shared |
| `mobile` | The quest is only on mobile devices |
| `unknown` | Something went wrong |

## Examples

### basic: Quest in a Message

### ended: Ended and Blocked

### unavailable: Unavailable Quest
