An Action Row puts the buttons of an app next to each other. It sets the space between them and wraps them when they do not fit.

Place it in a [Message](/components/message), a [Container](/components/container) or a [Collapsible](/components/collapsible), with [Buttons](/components/button) inside. Use `size="sm"` for the buttons. Inside an Action Row, a button with `loading` shows the dots that Discord draws until the app answers.

Set `error` to show a failed interaction below the buttons.

## What Fits in a Row

Discord allows up to 5 buttons in one Action Row, so start a new row for the sixth. Further actions can go in an [App Overflow Menu](/components/app-overflow-menu).

In Discord's API, a select menu also stands in an Action Row. Here, an [App Select](/components/app-select) looks the same with or without the row.

## Examples

### basic: Buttons in a Message
