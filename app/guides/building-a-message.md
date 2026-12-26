Most of what you build starts with a [Message](/components/message). This guide builds one from an app, step by step: plain text, the message it answers, an embed and buttons.

## Start With Text

A message needs a `user`, a `time` and its `content`. Set `app` on the user for the app tag.

<Example name="guides/text" />

The text is Discord Markdown, so `**bold**` and `||spoilers||` work. Mentions use names in place of IDs.

| Write | To get |
|---|---|
| `<@neo>` | A mention of a person |
| `<#roles>` | A channel |
| `<@&Mods:#9fc6eb>` | A role in its color |
| `<t:1798243200:R>` | A time, such as "in 2 hours" |

See [Markdown](/components/markdown) for the full list.

## Add a Reply

The line above a message comes from `context`. Its `type` is `reply` for the message it answers, or `command` for the slash command it came from.

<Example name="guides/reply" />

## Add an Embed

Anything inside a `Message` is drawn below its text. Put an [Embed](/components/embed) there for an app's answer.

<Example name="guides/embed" />

## Add Buttons

Place [buttons](/components/button) in an [Action Row](/components/action-row). It sets the space between them and wraps them when they do not fit.

<Example name="guides/buttons" />

<Info>
Use `size="sm"` for buttons in a message. That is the size Discord draws there.
</Info>

## Show Hover and Loading

Some things only appear while you point at them. For a screenshot, many components have a field that draws the state for you.

| Field | Effect |
|---|---|
| `hovered` | Draws it as if the pointer is over it |
| `open` or `defaultOpen` | Draws a menu or list open |
| `loading` | Draws it while it waits for an answer |

Here the message is `hovered`, so its [Message Actions](/components/message-actions) are visible.

<Example name="guides/state" />

The page of each component lists the ones it has.
