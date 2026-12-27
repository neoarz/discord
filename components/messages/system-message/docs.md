A System Message tells you what happened in a conversation, such as a new member or a pinned message. It has an icon in place of a picture. Place it between the [messages](/components/message) of a [Chat](/components/chat).

## Writing the Sentence

You write the sentence yourself as `children`, and `type` only sets the icon. Use `SystemMessageLink` for a name or a link, and `SystemMessageAction` for something you can do about it, after a dash at the end.

```tsx
<SystemMessage type="call" time="11:20 AM">
  <SystemMessageLink color="#3bc487">sam</SystemMessageLink> started a call.<SystemMessageAction>Join the call</SystemMessageAction>
</SystemMessage>
```

Both take `onClick`.

## System Message Types

| Name | Used for |
|---|---|
| `join` | Someone or something was added: a member, an app, a followed channel, a purchase |
| `leave` | Someone left or was removed, or an application was rejected |
| `friend` | A friend request was accepted |
| `boost` | A server boost |
| `pin` | A pinned message |
| `edit` | A new name or icon of a channel or group |
| `sync` | A channel that was linked to a game or app |
| `thread` | A thread was started |
| `call` | A call was started or has ended |
| `missed-call` | A call you missed |
| `voice` | A voice hangout was started |
| `stream` | A stream that is live, with a red Live badge as its icon |
| `stream-ended` | A stream that has ended |
| `stage-start` | A Stage was started |
| `stage` | A Stage has ended or has a new topic |
| `hand` | Someone asked to speak on a Stage |
| `speaker` | Someone became a speaker on a Stage |
| `poll` | A poll has closed |
| `subscription` | An app was upgraded to premium for the server |
| `nitro` | An offer or invite for Nitro |
| `game` | Someone wrote to you from a game |
| `leaderboard` | The leaderboard of a server |
| `whiteboard` | The whiteboard of a server is in use |
| `music` | Music in a server |
| `warning` | The server is about to be removed from Discovery |
| `removed` | The server was removed from Discovery |
| `restored` | The server is in Discovery again |
| `ban` | A moderator banned the reported member |
| `kick` | A moderator kicked the reported member |
| `timeout` | A moderator timed out the reported member |
| `delete` | A moderator deleted the reported message |
| `resolved` | A moderator closed the report |

## Cards

Some lines come with a card. Where it goes depends on the card.

| Card | Where it goes |
|---|---|
| [Thread Preview](/components/thread-preview) | `thread` of the System Message |
| `SystemMessagePollCard` | `card` of the System Message |
| `SystemMessageWave` | `card` of the System Message about a new member |
| `SystemMessageWelcomeCard`, `SystemMessageThanksCard` | In the `card` prop |
| `SystemMessageGiftCard`, `SystemMessageTrialCard`, `SystemMessageNitroCard` | Alone, as a line of its own |
| `SystemMessageVoiceInviteCard` | Inside a [Message](/components/message), because a person sends it |

For a `SystemMessagePollCard`, set `answer`, `emoji` and `percent` for a winner, only `percent` for a tie, and nothing when nobody voted.

For a `SystemMessageVoiceInviteCard`, set `serverName`, `channelName` and the `users` in voice, starting with the one who invites. Up to four pictures fit. With more people there are three and a number. Hover or focus the number to see everyone in voice. Set `own` when you sent the invite, `authorAbsent` when the sender is not in voice, and `joined` when you are.

## AutoMod

A `SystemMessageAutomodLine` has the name and picture of AutoMod in place of an icon. It has two uses.

- For a message AutoMod stopped, set `message`. The reasons go in `details`, and what moderators did already in `completed`
- For a safety alert, put a `SystemMessageAlertCard` inside it. Its `variant` is `danger`, `success` or `info`

```tsx
<SystemMessageAutomodLine time="11:20 AM" title="safety alert!">
  <SystemMessageAlertCard title="Unusual Join Activity Detected" details={['2 minutes ago']} actions={['Actions', 'Mark as resolved']}>
    Review the members who joined.
  </SystemMessageAlertCard>
</SystemMessageAutomodLine>
```

In `message`, a `keyword` gets a yellow background.

The `actions` are the words of the links. A click calls `onAction` with the words you gave.

## Examples

### types: Common Types

### membership: Members and Friends

The first line has the button to greet a new member.

### call: Calls and Streams

### channel-change: Channel Changes

### thread: Threads

### stage: Stages

### boost: Server Boosts

### poll-result: Poll Results

A winner, a tie, and a poll without votes.

### voice-invite: Voice Invites

People in voice, an empty channel, and an invite you sent.

### gift: Friendship Anniversary

### nitro: Nitro Trials and Offers

A trial from a friend, a trial you sent, and an offer from Discord.

### purchase: Subscriptions and Purchases

A new subscriber gets a `SystemMessageWelcomeCard`, and a purchase gets a `SystemMessageThanksCard`.

### automod: Message Stopped by AutoMod

In the second one, point at the icons at the end to see what a moderator did.

### incident: Safety Alerts

### report: Reports

### application: Applications to Join

### app-change: Added Apps

### discovery: Server Discovery

### server-space: Leaderboard and Whiteboard

### media-mention: Reply to a Moment in a Video

These are normal [messages](/components/message), with `media` in their `context` and a `mediaTime`.
