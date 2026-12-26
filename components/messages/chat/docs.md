A Chat is everything to the right of the channel list: the header, the messages, the message box and the member list. It puts these parts in their places, and you fill them with other components.

Put [messages](/components/message), [system messages](/components/system-message) and [dividers](/components/message-divider) inside it, the oldest first.

## Height and Scrolling

Give it a height with `className`. The newest message is in view at the start, and older ones are reached by scrolling up.

## Where Each Part Goes

```tsx
<Chat
  className="h-150"
  header={<ChannelHeader name="general" />}
  typingIndicator={<TypingIndicator userNames={['alex']} />}
  chatBox={<ChatBox />}
>
  <MessageDivider>December 24, 2026</MessageDivider>
  <Message user={neo} time="7:58 PM" content="Who has time on Friday?" />
</Chat>
```

| Where | What goes there |
|---|---|
| `header` | [Channel Header](/components/channel-header), and a `ChatSafetyBanner` below it |
| `children` | The messages, with a `ChatStart` before the first one, or a `ChatSkeleton` while older ones load |
| `bars` | `ChatUnreadBar` and `ChatBar` |
| `typingIndicator` | [Typing Indicator](/components/typing-indicator) |
| `chatBox` | [Chat Box](/components/chat-box) |
| `sidebar` | [Member List](/components/member-list) |

## Bars Over the Messages

`ChatUnreadBar` stands at the top while the first new message is above. Set `messageCount` and `since`, and `estimated` to write the count as `50+`. `onJump` is called by the text and `onRead` by Mark As Read.

`ChatBar` stands at the bottom. Its `type` sets the words and the button, and `onAction` is called by that button. Set `loading` to show dots in its place. In the light theme the dots are only visible on the red bar, like in Discord.

| Type | Text | Button |
|---|---|---|
| `older` | You're Viewing Older Messages | Jump To Present |
| `reply` | You Are Viewing a Reply. | Jump To Original Message |
| `error` | Messages Failed To Load | Try Again |

Neither bar follows the scrolling. Draw it when you want it to be seen.

## Chat Start

A `ChatStart` is the welcome at the top of a channel, a thread or a direct message. It takes a `title`, a sentence as `children`, and buttons in `actions`.

- For a channel, set `icon`, such as `text` or `text-lock`
- For a thread, set `type="thread"` and `icon="thread"`
- For a person, set `avatar` in place of `icon`, and the username in `subtitle`

## Safety Banner

A `ChatSafetyBanner` warns you about the other person in a direct message. It takes a `title`, the warning as `children`, buttons in `actions`, and `onClose` for the close button. Put it after the Channel Header in `header`, not in `bars`.

## Examples

### basic: Channel

### bars: Bars

New messages above, older messages, a reply, loading, and an error.

### welcome: Start of a Conversation

A public channel, a private channel, a thread and a direct message.

### new-server: Start of a New Server

A `ChatServerStart` stands in place of the `ChatStart` in the first channel of a server.

### loading: Loading

The default `ChatSkeleton` draws four people. Change that with `groupCount`. Set `compact` when the messages are compact.

### safety-warning: Safety Warning
