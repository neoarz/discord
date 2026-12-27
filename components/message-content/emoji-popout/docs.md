An Emoji Popout shows what an emoji is called, where it comes from and who can use it. It opens when you click an emoji in a message, or a sticker from a server.

Emoji in [Markdown](/components/markdown) open one without your help. For another emoji, pass it to the `popout` field of [Emoji](/components/emoji). `EmojiPopoutPanel` is the empty box, for other content.

## Server

`server` adds a darker part that names the server. What it says depends on two fields.

| Set | To draw |
|---|---|
| `joined` | That the emoji is from this server, without its other emoji |
| `onlineCount` | How many members are online, and that the server is discoverable |
| Neither | An invite-only server |

A discoverable server you have not joined gets a Join Server link, unless the main button is Join Server. Use `actionKind="join"` for a join button with different wording. `actionKind="nitro"` adds the Nitro wheel and is the default for Get Nitro. Only discoverable servers you have not joined show more emoji.

## Emoji Popout Server Badges

| Name | Meaning |
|---|---|
| `verified` | Verified |
| `partner` | Discord Partner |
| `verified-partner` | Verified and partnered |
| `staff` | A server for Discord's own employees |
| `hub` | Student Hub |
| `verified-hub` | Verified Student Hub |

## Examples

### basic: Default and Custom Emoji

A default emoji, one from a server you are in, and one from a server you can join.
