Markdown draws a text with Discord's formatting: bold words, lists, mentions, emoji and more. The text of a [Message](/components/message) and the description of an [Embed](/components/embed) already use it, so you can write everything on this page there.

Use it yourself for text in your own layout. `MarkdownInline` draws the same without a box around it, for a few words inside a line.

## Text Styles

| Write | To get |
|---|---|
| `**bold**` | Bold text |
| `*italic*` or `_italic_` | Italic text |
| `***both***` | Bold and italic text |
| `__underline__` | Underlined text |
| `~~strike~~` | Text with a line through it |
| `\|\|spoiler\|\|` | Text that is hidden until you click it |
| `\*` | The sign itself, without formatting. This works for every sign that is not a letter, a number or a space |

Styles can be combined, such as `__**bold and underlined**__`.

For inline code, put one backtick before and after the words. If the code has a backtick in it, use two on each side. Nothing inside code is formatted.

## Blocks

Each of these has to be at the start of a line, with the space after the sign.

| Write | To get |
|---|---|
| `# Title` | A large heading |
| `## Title` | A medium heading |
| `### Title` | A small heading. There are no smaller ones |
| `-# words` | Small gray text |
| `- item` or `* item` | A list with dots |
| `1. item` | A list with numbers, which starts at the number you write |
| `> words` | A quote. Lines below each other become one quote |
| `>>> words` | A quote that goes on to the end of the text |

Put two spaces before an item to place it in the list above. Lists can go 11 levels deep.

For a [Code Block](/components/code-block), put three backticks before and after the code. Write a language such as `ts` right after the first three, and start the code on the next line.

Line breaks stay as you write them. Tables, horizontal lines and pictures are not part of Discord Markdown.

## Links

| Write | To get |
|---|---|
| `https://example.com` | A link |
| `<https://example.com>` | The same link. In Discord, this one gets no embed |
| `[words](https://example.com)` | A link with your own words |
| `[words](https://example.com "Title")` | The same, with a title when you point at it |
| `<neo@example.com>` | An email address |
| `<+1 555 0100>` | A phone number. `<tel:+15550100>` and `<sms:+15550100>` work too |
| A link to a file on Discord's servers | The name of the file with an icon |
| A link to a channel or a message on Discord | A mention of an unknown channel |

A link with your own words stays plain text in these cases, as in Discord:

- The address does not start with `http`, `https`, `mailto`, `tel`, `sms` or `discord`
- The words contain another link, a mention or an invite such as `discord.gg/game`
- The words contain an emoji, and the `type` is not `app-message`, `embed` or `embed-field`

In a message, a link that shares a game server is left out.

## Mentions

Discord writes mentions with IDs. Here, write the name in place of the ID.

| Write | To get |
|---|---|
| `<@neo>` | A person. `<@!neo>` is the same |
| `<@&Mods>` | A role |
| `<@&Mods:#9fc6eb>` | A role in its color, as six digits after the # |
| `@everyone` or `@here` | Everyone |
| `<#general>` | A text channel |
| `<#Lounge:voice>` | A channel with another icon, from the table below |
| `</play:1>` | A slash command. Any short number works as its ID |
| `</timer create:1>` | A command with a subcommand. With a space in it, you can leave out the ID |
| `<id:guide>` or `<id:home>` | Server Guide |
| `<id:browse>` | Browse Channels |
| `<id:customize>` | Channels & Roles |
| `<id:linked-roles>` | Linked Roles |

The name of a person can have a color too, such as `<@neo:#9fc6eb>`.

These words can follow the name of a channel:

| Write | Icon |
|---|---|
| `voice`, `stage`, `forum`, `media` or `announcements` | That kind of channel |
| `thread` or `post` | A thread, or a post in a forum |
| `locked` | A voice channel you cannot join |
| `text-nsfw`, `voice-nsfw`, `forum-nsfw`, `media-nsfw` or `announcements-nsfw` | That kind of channel with an age limit |

<Warning>
Real IDs are drawn as unknown, because there is no server to look them up in: `<@80351110224678912>` gives an unknown user in a message, `<#80351110224678912>` an unknown channel, `<@&80351110224678912>` an unknown role and `<@$80351110224678912>` an unknown game. A command with an ID of 17 digits or more is plain text.
</Warning>

## Timestamps

A timestamp has a gray background, and shows the full date when you point at it. The number is a Unix time in seconds. The time is written in the time zone of the person who looks at it. The results below are for New York.

| Write | To get |
|---|---|
| `<t:1798243200>` | December 25, 2026 at 7:00 PM |
| `<t:1798243200:t>` | 7:00 PM |
| `<t:1798243200:T>` | 7:00:00 PM |
| `<t:1798243200:d>` | 12/25/26 |
| `<t:1798243200:D>` | December 25, 2026 |
| `<t:1798243200:f>` | December 25, 2026 at 7:00 PM |
| `<t:1798243200:F>` | Friday, December 25, 2026 at 7:00 PM |
| `<t:1798243200:s>` | 12/25/26, 7:00 PM |
| `<t:1798243200:S>` | 12/25/26, 7:00:00 PM |
| `<t:1798243200:R>` | The time from now, such as in 2 hours, which keeps counting |

For a screenshot that always looks the same, write the words yourself. Discord does not have these two.

| Write | To get |
|---|---|
| `<t:in 5 minutes>` | Your words, without a tooltip |
| `<t:in 5 minutes\|Friday, 7:00 PM>` | Your words, with your own tooltip |

## Emoji

| Write | To get |
|---|---|
| An emoji character | The emoji as Discord draws it |
| `:fire:` | The emoji with that name. An unknown name stays as text |
| `:wave_tone2:` or `:wave::skin-tone-2:` | An emoji with a skin tone, from 1 for light to 5 for dark |
| `<:capybara:80351110224678912>` | A custom emoji, loaded from Discord with its ID |
| `<a:capybara:80351110224678912>` | A custom emoji that moves |

You can also use your own pictures and [icons](/components/icon). Discord does not have these.

| Write | To get |
|---|---|
| `<:/emoji/duck.png:>` | A picture from a URL |
| `<:lock:>` | An icon |
| `<:duck\|/emoji/duck.png:>` | Either one with a name, which adds a tooltip and details on a click |

## Markdown Inline Types

`MarkdownInline` takes the same values as `Markdown`, from the table below. Without a `type`, it uses `reply`, which still draws headings and lists. Use `preview` or `poll` when there must be none.

## Markdown Types

`type` says where the text is. What Discord does not allow there stays as you wrote it.

| Name | Used for | Not formatted |
|---|---|---|
| `message` | A message from a person | Emoji in links with your own words |
| `automod` | A message stopped by AutoMod | Bare URLs, masked links, headings, lists and game mentions |
| `app-message` | A message from an app | Everything works |
| `text-display` | Text in an app component | Keeps shared game server links |
| `embed` | The description of an embed | Everything works |
| `embed-field` | The value of an embed field | Headings |
| `embed-title` | The title of an embed, and the names of its fields | Headings, lists, small text, code blocks, links with your own words, and mentions of people and roles |
| `embed-title-link` | The title of an embed that is a link | The same as `embed-title`, and all other links |
| `poll` | The question and the answers of a poll | Everything but bold, italic, underline, strike, inline code, timestamps and emoji characters |
| `reply` | The line above a reply | Quotes. Code blocks look like inline code |
| `thread-preview` | The last message of a thread | The same as `reply`, and headings and lists |
| `preview` | The last message in a list of conversations | The same as `thread-preview`, and all links |
| `event` | The description of an event | Quotes, code blocks and game mentions |
| `bio` | The text on a profile | Headings, lists, code blocks, links with your own words, and mentions of people and roles |
| `topic` | The topic of a channel | Headings, lists, small text, quotes and all code |
| `voice-status` | The status of a voice channel | The same as `topic`, and web links and mentions of people, roles and channels |

`reply`, `thread-preview` and `preview` put everything on one line.

## Too Much Formatting

A text can have fewer than 200 formatted parts, such as bold words, links and emoji. A message with 200 or more is drawn without any formatting. In other places, the text ends there.

## Examples

### formatting: Formatting

### emoji-only: Emoji Only

Emoji are larger when a message has nothing else. Set `jumboEmoji` to get this outside a message.
