A Poll asks a question that people answer with a vote. Place it inside a [Message](/components/message).

It works on its own: you can vote, see the results and take your vote back. A `closed` poll only shows the result, with a green line around the winner.

## Votes

Set `voteCount` for each answer. The total and the percentages are worked out for you.

- `selected` marks the answer you picked. Set it on more than one only with `multiple`
- In a poll that starts with `results` or `closed`, `voteCount` includes your own vote. An answer with `selected` therefore needs at least 1
- In a poll that starts with `voting`, your vote is added when you click Vote
- A click on Vote or Remove Vote calls `onVote`, and a click on a number of votes calls `onShowVoters`

## Examples

### voting: Voting

### results: Final Result

Point at a number of votes to see who voted.

### read-only: In a Forward
