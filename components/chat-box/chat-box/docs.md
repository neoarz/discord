Pass a Chat Box to `chatBox` of a [Chat](/components/chat), or use it alone. It has a plus button for files at the start and buttons for gifts, GIFs, stickers, emoji and apps at the end.

## Reading the Text

The box keeps the text itself. It starts with `defaultValue`, and you follow it with `onChange`, as on a normal `textarea`. There is no `value`, so give the box a new `key` to empty it, for example a number that grows each time you send.

`onSubmit` is called by the Enter key, and by the send button that `showSendButton` adds. It is not called while the box is empty. Shift+Enter and Alt+Enter start a new line. Enter does too inside an open code block.

```tsx
<ChatBox
  key={sentCount}
  autoFocus
  onChange={(event) => setText(event.currentTarget.value)}
  onSubmit={() => {
    send(text);
    setSentCount(sentCount + 1);
  }}
/>
```

To use Enter for something else, such as a suggestion in an [Autocomplete](/components/autocomplete), call `event.preventDefault()` in `onKeyDown`. The box then does not send.

## Parts Around the Text

| Where | What goes there |
|---|---|
| `bars` | `ChatBoxReplyBar`, `ChatBoxBar` or `CommandFormBar`, joined to the top of the box |
| `floatingBars` | `ChatBoxWelcomeBar`, above the other bars |
| `attachments` | `ChatBoxStickers`, then [Upload Preview](/components/upload-preview) |
| `command` | The app icon in place of the plus. Set `showEmoji` when the current option takes text |
| `children` | [Command Form](/components/command-form), or text with a [Mention](/components/mention), drawn in place of the text box |
| `voiceRecorder` | [Voice Recorder](/components/voice-recorder), in place of the text and all buttons |

You cannot type in a box that has `children`. Use them to draw text a normal text box cannot show.

A `ChatBoxReplyBar` names the `user` you reply to. Its `mention` is the switch that notifies them: change it in `onMentionChange`, or leave it out in a direct message. A `ChatBoxBar` holds any other text, with your own buttons in `actions`. For a scheduled message, open the time again in `onTextClick`.

## Pickers

The box does not draw a picker. `onPick` tells you which button was clicked, and `openPicker` makes that button look pressed. Draw the [Expression Picker](/components/expression-picker) above the box yourself.

```tsx
<ChatBox openPicker={picker} onPick={setPicker} />
```

## Character Limit

A message can have 2000 characters, or 4000 with `nitro`. The number of characters left appears when a tenth remains, and turns red below zero. You can keep typing, so check the length before you send.

## When You Cannot Write

Set `disabled` in a channel where you can read but not write, and optionally pass a different `placeholder`. The box hides the draft until you can write again. For other reasons, draw a notice in place of the Chat Box.

- `ChatBoxTimeoutNotice` is for a timeout; set `remaining` to the time left, and show a `ChatBoxTimeoutCard` once when it begins
- `ChatBoxRequestNotice` is for a message from someone you do not know, with `onAccept` and `onDecline`
- `ChatBoxNotice` is for everything else, with your own `title`, `description` and buttons

## Examples

### basic: Message Box

### replying: Replying and Scheduling

A reply with the switch on, one with it off in a long chain of replies, one in a direct message, and a scheduled message.

### welcome: First Steps of a New Member

### states: Stickers, Edges and Loading

### character-limit: Near the Limit

The limit is lowered with `maxLength` here, so a short text is already too long.

### blocked: Notices
