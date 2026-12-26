A Message is one row of a conversation: a picture, a name, a time and the text. Place it in a [Chat](/components/chat), or use it alone for a screenshot.

What you put inside a Message is drawn below its text, such as an [Embed](/components/embed) or an [Attachment](/components/attachment). For the lines Discord writes itself, such as "neo joined the party", use a [System Message](/components/system-message).

## Messages in a Row

Set `user` on the first message of a person and leave it out on the ones that follow. Those have no picture or name, and their `time` stands at the left while you point at them.

```tsx
<Message user={neo} time="11:31 AM" content="who brings the snacks?" />
<Message time="11:32 AM" content="i can bring pizza" />
```

Always set `user` on a message with a `context`. The `context` line is drawn up from the picture, which is missing without one.

## Message Text

The `content` is Discord Markdown. Mentions take a name in place of an ID: `<@neo>` for a person, `<#general>` for a channel. See [Markdown](/components/markdown) for everything you can write.

## Parts of a Message

| Where | What goes there |
|---|---|
| `children` | [Embed](/components/embed), [Attachment](/components/attachment), [Sticker](/components/sticker), [Poll](/components/poll), [Invite](/components/invite), [Action Row](/components/action-row), [Reactions](/components/reactions), [Thread Preview](/components/thread-preview), `MessageForward` |
| `context` | The message it answers, or the slash command it came from |
| `userTag` | [Server Tag](/components/server-tag) |
| `actions` | [Message Actions](/components/message-actions) |
| `editor` | [Message Editor](/components/message-editor) |

```tsx
<Message user={bored} time="11:36 AM" content="Game night is on Friday.">
  <Embed title="Game Night" description="Doors open at 7 PM" />
  <ActionRow>
    <Button size="sm">Join</Button>
  </ActionRow>
  <Reactions reactions={[{ emoji: '🎉', count: 3 }]} />
</Message>
```

Reactions always come after the other content, and a Thread Preview comes last, in whatever order you write them.

## Replies and Commands

The `context` is an object, and its `type` decides which other fields it has.

| You want to show | Set |
|---|---|
| A reply | `type: 'reply'`, `user` and `text` |
| A reply that notified the person | `mention: true` as well |
| A reply to a picture, sticker or voice message | `attachment` in place of `text` |
| A reply to a deleted message | `state: 'deleted'`, without `user` |
| A reply to a line Discord wrote | `system` and `text`, without `user` |
| A slash command | `type: 'command'`, `user` and `command` |
| A command from a right click on a person or message | `target` as well: a user, or an object with `type: 'reply'` |
| An activity someone started | `type: 'command'` and `user`, without `command` |

```tsx
<Message
  user={bored}
  time="11:33 AM"
  context={{ type: 'command', user: sam, command: 'timer create' }}
  content="The timer runs every 30 minutes."
/>
```

## Message Highlights

| Name | Used for | Color |
|---|---|---|
| `ephemeral` | An app's answer that only you can see; it adds a note below | Blurple |
| `mention` | A message that mentions you | Yellow |
| `reply` | The message you are writing a reply to | Blurple |
| `jump` | The message you jumped to, such as from a reply | Blurple |
| `automod` | A message that AutoMod stopped | Red |
| `nitro` | A message from Discord about Nitro | Purple to pink |

The note of an `ephemeral` message has a Dismiss link. Remove the message when it calls `onDismiss`. Set `dismissible={false}` to remove the link, or `ephemeralReason` to say why only you can see the message.

## Forwarded Messages

Put a `MessageForward` inside a Message without `content`. It takes the forwarded `content`, a `source` with the name and time of the original, and embeds or attachments as `children`. Text the person added is a second Message below it.

```tsx
<Message user={neo} time="11:38 AM">
  <MessageForward content="Bring snacks." source={{ name: 'Game Night', time: '11:02 AM' }} />
</Message>
<Message content="see this" />
```

## Hidden Messages

A `MessageGroup` hides messages behind one line with a Show link. Put it between the other messages, with the hidden ones inside. Its `type` sets the line:

- `blocked` is for people you blocked, and is the default
- `ignored` is for people you ignored
- `spam` is for a likely spammer
- `suspended` is for an account Discord suspended; it has no link, because Discord removed the messages
- `unlinked` is for people who wrote from a game without a linked Discord account; put their names in `userNames`

Set `messageCount` yourself, because the group does not count what is inside. Messages start hidden, unless you set `defaultCollapsed={false}`.

## Compact Messages

Discord has a second, denser layout in its settings. Set `compact` for it, and give every message a `user`: the name is repeated on each line. Set `continued` on the messages that follow one from the same person, so that their time only shows while you point at them.

```tsx
<Message compact user={sam} time="11:31 AM" content="game night on friday?" />
<Message compact continued user={sam} time="11:32 AM" content="I can bring the big table." />
```

## Clicks

`onPartClick` is called when someone clicks the author, the message above, a command or the moment of a video. It gets the name of that part, such as `author` or `reply`. Jump to the message then, for example.

To open a profile, set `profile`. A click on the picture or the name shows it beside them. A reply and a command take one as well, for the person in the line above the message.

```tsx
<Message user={neo} time="11:31 AM" content="hello" profile={<UserProfilePopout user={neo} username="neoarz" />} />
```

## Examples

### basic: Two Messages

### reply: Reply

### slash-command: Slash Commands

A command, whose options open with a click on it, a command used on a person, one used on a message, an activity, and an answer with a reason.

### reply-states: Every Kind of Reply

Among them: a picture, a voice message, a deleted message, and a line Discord wrote.

### mentioned: Mention

### ephemeral: Only You Can See It

### states: States

In order: edited with a server tag, pointed at, sending, failed, silent, timed out, replied to, jumped to, and a message Discord cannot show.

### app-waiting: Waiting for an App

### name-styles: Decoration, Gradient and Nitro Names

### badges: Badges and Role Dots

A new member, a role from a linked account, and a role color as a dot.

### compact: A Compact Conversation

### forwarded: Forwarded Message

### blocked: Blocked and Ignored Messages

Click Show or Hide to fold a group.

### publish: Share an Announcement

A `MessagePublishHint` stands under your own message in an announcement channel.
