An Activity Card shows what a friend does right now. Discord lists these cards under Active Now, beside your friends.

The card itself is only the header. Put one section inside it for each thing they do:

| Section | Shows |
|---|---|
| `ActivityCardVoice` | A voice channel they are in |
| `ActivityCardGame` | A game, or anything else with its own picture and text |
| `ActivityCardStream` | Their stream, with a preview |
| `ActivityCardTwitch` | Their stream on Twitch, with a link on the preview |
| `ActivityCardEmbedded` | An activity they play in a voice channel, with the people in it |

```tsx
<ActivityCard user={neo} subtext="Minecraft – 2h" image="/images/games/minecraft.webp">
  <ActivityCardVoice serverName="Game Night" channelName="Lounge" users={[neo, sam]} />
  <ActivityCardStream user={neo} subtext="Minecraft" />
</ActivityCard>
```

A click on the card calls `onClick`, which opens a menu in Discord. Draw the card with `open` while that menu is there.

In `users`, use `"unknown"` for someone without a name and `"empty"` for a free place. `onMember` receives the person whose picture you click. On a game, `onGame` opens the picture or title separately from Join. For a song on Spotify, set `spotify`.

Give every server a `serverIcon`. Discord writes the initials of a server without one in white, also in the light theme, where you cannot see them.

The card fills the width of the element it is in. For the activity on a profile, use the cards of [User Profile](/components/user-profile).

## Examples

### basic: Games and Voice

### live: Live Stream

Point at the preview to see the words of `actionLabel`.
