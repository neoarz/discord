A Typing Indicator has three moving dots before the names. Place it above a [Chat Box](/components/chat-box), or pass it to `typingIndicator` of a [Chat](/components/chat).

Keep it there when nobody is typing. An empty `userNames` draws an empty line of the same height, so nothing moves.

## What It Says

| Who is typing | It says |
|---|---|
| One to three people | Their names, such as "neo and sam are typing..." |
| More than three | "Several people are typing..." |
| Names that do not fit | "Multiple people are typing..." |

## Slowmode

In a channel with slowmode, put a `TypingIndicatorSlowmode` inside. It stands at the right end, and its tooltip says how often members can write.

```tsx
<TypingIndicator userNames={['neo']}>
  <TypingIndicatorSlowmode interval="10 seconds" remaining="0:07" />
</TypingIndicator>
```

Update `remaining` yourself, because it does not count down.

## Only the Words

`TypingIndicatorText` is the sentence without the dots, for other places that say who is typing, such as a [Forum Post](/components/forum-post).

## Examples

### basic: Two People

### slow-channel: Channel With Slowmode

The second one is red, as after pressing Enter too early.
