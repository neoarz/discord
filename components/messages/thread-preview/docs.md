A Thread Preview shows the name of a thread, how many messages it has, and the newest one. Place it inside the [Message](/components/message), which draws the line from the picture to the card. When Discord wrote that someone started a thread, pass it to `thread` of a [System Message](/components/system-message) instead.

## Opening the Thread

The whole card is one button. Open the thread with `onClick`, which the Enter and Space keys call too.

## Second Line

| You set | It says |
|---|---|
| `lastMessage` | Who wrote it, the text and the time |
| Only `time` | There are no recent messages in this thread, and the time |
| `messageCount={0}` | There are no messages in this thread yet |

Text you cannot read has a `state` in `lastMessage`: `blocked`, `ignored`, or `hidden` for a thread you have to open first.

## Examples

### basic: Thread

### states: States

An empty thread, an old one, a last message with only a picture, and a name that is cut off.
