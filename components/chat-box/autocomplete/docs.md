An Autocomplete is the list of suggestions above the message box while you type `@`, `#`, `:` or `/`. Place it just above a [Chat Box](/components/chat-box).

## Building the List

Build the list from titles and options. It does not search: draw the options that match, and set `selected` on one of them.

```tsx
<Autocomplete label="Members">
  <AutocompleteTitle query="@ro">Members</AutocompleteTitle>
  <AutocompleteOption avatar="/neo.png" status="online" description="neo" selected>
    neo
  </AutocompleteOption>
  <AutocompleteDivider />
  <AutocompleteOption roleColor="#e67e22">@Moderator</AutocompleteOption>
</Autocomplete>
```

- `AutocompleteTitle` says what the options below it are. For GIF results, wrap the query in `<strong>`
- `AutocompleteDivider` is the line between people, @everyone and roles
- `AutocompleteLoading` draws gray bars while the options load
- `AutocompleteMessage` says that nothing matches, or any other text you give it
- `AutocompleteNitroOffer` counts the emoji you could use with Nitro, below the ones you can
- `AutocompleteGifs` holds one `AutocompleteGif` for each result of `/gif`

The arrow keys move between the options once one of them has the focus. While you are still typing in the box, move `selected` yourself.

## Pictures

An option has one picture at the start. When you set several of these fields, the first one in this list is used.

| Field | For |
|---|---|
| `avatar` | A person, with `status` for the dot |
| `channelType` | A channel, by the names of [Channel Icon](/components/channel-icon) |
| `emoji` | An emoji |
| `image` | Anything else, such as a sticker |

A role has no picture. Set `roleColor`, and `roleDot` to show the color as a dot.

## Command Lists

For a list of commands that match what you typed, put `AutocompleteCommand` in an Autocomplete. It takes the `name` without the slash, a `description`, its `options` and the app as `user`. The options show while you point at the command or it is `selected`.

For the full list after a single `/`, use `AutocompleteCommandBrowser` in place of the Autocomplete. It takes one group per app, and a group without a `user` holds the commands of Discord itself. For Frequently Used, put a group with `frequent: true` first and set `user` on each command. The mark on the left follows the list as you scroll. Click an app at the left to see only its commands, and again to see all of them. A group with no commands says that you may not use any, and `loading` draws gray bars.

```tsx
<AutocompleteCommandBrowser
  onSelect={(name) => setText(`/${name} `)}
  groups={[
    { user: bored, commands: [{ name: 'remind', description: 'Reminds someone later' }] },
    { commands: [{ name: 'shrug', description: 'Adds a shrug to your message' }] },
  ]}
/>
```

## Examples

### basic: Members and Roles

### channels-and-emoji: Channels, Emoji and Loading

### commands: Commands

The full list after `/`, and the matches for `/re`.

### results: GIFs, Nitro, No Results and Loading

The commands of the first app are still loading, and you may not use any of the second app.
