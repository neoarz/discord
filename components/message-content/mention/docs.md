A Mention is a name inside a text that leads to a person, a role, a channel or a command. In the text of a [Message](/components/message), write it in Markdown, such as `<@neo>`. The [Markdown](/components/markdown#mentions) page lists how to write each one.

Use this component for a mention outside of Markdown.

## Mention Types

| Name | Drawn as |
|---|---|
| `user` | A person, with an @ before the name |
| `role` | A role, with an @ before the name; set `color` for its color |
| `everyone` | `@everyone` or `@here`, which cannot be clicked; set `name` to `everyone` or `here` |
| `channel` | A channel, with the icon from `channelType` |
| `command` | A slash command, with a / before the name |
| `game` | A game, with an icon |
| `attachment` | A file, with an icon |

## Mention Channel Types

| Name | Used for |
|---|---|
| `text` | A text channel |
| `voice` | A voice channel |
| `stage` | A stage |
| `announcements` | An announcement channel |
| `forum` | A forum |
| `media` | A media channel |
| `thread` | A thread |
| `post` | A post in a forum |
| `locked` | A voice channel you cannot join |
| `text-nsfw` | A text channel with an age limit |
| `voice-nsfw` | A voice channel with an age limit |
| `announcements-nsfw` | An announcement channel with an age limit |
| `forum-nsfw` | A forum with an age limit |
| `media-nsfw` | A media channel with an age limit |
| `guide` | The Server Guide |
| `browse` | Browse Channels, and Channels & Roles |
| `linked-roles` | Linked Roles |
| `message` | A link to a message, when its channel is not known |
| `app` | An app channel |
| `app-nsfw` | An app channel with an age limit |
| `text-spoiler` | A text channel marked as a spoiler |
| `voice-spoiler` | A voice channel marked as a spoiler |
| `announcements-spoiler` | An announcement channel marked as a spoiler |
| `forum-spoiler` | A forum marked as a spoiler |
| `app-spoiler` | An app channel marked as a spoiler |

## Links to a Message or Another Server

A link to a message is drawn as its channel with an arrow and a chat icon. A channel of another server has the server before it.

```tsx
<Mention type="channel" name="general" message />
<Mention type="channel" name="rules" server={{ name: 'Game Night' }} />
```

## Examples

### types: Types and Channels

### links: Links
