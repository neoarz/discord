The Quick Switcher finds channels, people, servers and games by name. Discord opens it with Ctrl+K, or Cmd+K on a Mac.

Place it in a [Modal Layer](/components/modal-layer) with `instant` to open it over a page. The `QuickSwitcherButton` is the search button above the list of direct messages. Open the layer in its `onClick`.

```tsx
<QuickSwitcherButton onClick={() => setOpen(true)} />
<ModalLayer open={open} onClose={() => setOpen(false)} instant>
  <QuickSwitcher items={items} previous={previous} onSelect={goTo} onDismiss={() => setOpen(false)} />
</ModalLayer>
```

## Searching

The component searches the `name` and the `keywords` of all `items`. Names that start with the text come first. For channels, you can include the server or category name, as in `#staff night` for staff in Game Night. A space also matches a hyphen. Mixed searches show up to five matches of each kind, with up to three games at the end. A search with a symbol or a single matching kind can show up to 100 results. Games still stop at three unless you use `$`.

The empty field shows up to seven `previous` items. If `drafts`, `mentionChannels` or `unread` has more to show, it shows three previous items followed by those groups. Set `showTutorial` until the first switch to show the instructions above the window.

A symbol at the start shows only one kind of result:

| Symbol | Finds |
|---|---|
| `@` | People |
| `#` | Text channels and threads. With a search term, also voice channels and stages |
| `!` | Voice channels and stages |
| `*` | Servers |
| `$` | Games, once you type a name after it |

When a search with a symbol finds nothing, only the line above the results stays, such as "Searching Servers". Without a symbol, it says "Can’t seem to find what you’re looking for?".

## Keys

The component handles these keys while the field has the focus:

- The up and down arrows, or Ctrl+P and Ctrl+N, move through the results
- Enter calls `onSelect`. Alt+Enter calls `onAltEnter` instead
- Ctrl or Cmd with K or T calls `onDismiss`
- Escape empties the field. When it is empty, Escape calls `onDismiss` or lets the Modal Layer close

## Quick Switcher Item Types

| Name | Draws |
|---|---|
| `text` | The icon of a text channel |
| `voice` | The icon of a voice channel |
| `stage` | The icon of a stage |
| `forum` | The icon of a forum |
| `media` | The icon of a media channel |
| `announcements` | The icon of an announcement channel |
| `rules` | The icon of a rules channel |
| `app` | The icon of a channel of an app |
| `thread` | The icon of a thread |
| `server` | The picture of the server, or its initials |
| `user` | The avatar of the person, with their `status` |
| `group` | The picture of a group conversation |
| `game` | The picture of the game |
| `page` | The `icon` you set |

A `page` is a part of Discord itself, such as the Shop or the Settings. It is also what Discord shows for a link you paste: "Go to link" with the icon `link`, or "Open invite" with `magic-door`.

## Examples

### open: Previous Channels

### results: Every Kind of Result

### channels: Searching Channels

With `defaultQuery="#"`. The channel "staff" is `private`.
