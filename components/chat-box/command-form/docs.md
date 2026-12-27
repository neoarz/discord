A Command Form is what you see after you choose a slash command: its name, and a box for each option. Place it inside a [Chat Box](/components/chat-box), where it takes the place of the text.

A `CommandFormBar` explains the command or the option you are filling in. Pass it to `bars` of the same Chat Box.

## Name, Options and Bar

```tsx
<ChatBox command={{ icon: <img src="/avatars/bored.webp" alt="bored" />, showEmoji: true }} bars={<CommandFormBar title="message" description="What to remind them about" />}>
  <CommandForm
    name="remind"
    options={[
      { name: 'user', value: <Mention name="neo" /> },
      { name: 'message', value: 'bring the snacks', selected: true },
    ]}
    remainingCount={1}
  />
</ChatBox>
```

Pass the app icon in `command`. Set `showEmoji` while filling in an option, except for files.

It is a drawing of the form. You cannot type in the options, so set each `value` yourself.

- Set `selected` on the option you are filling in, and name it in the `title` of the bar
- For a wrong value, set `invalid` on the option and `error` on the bar

## Before and Beside It

For the list of commands you choose from first, use [Autocomplete](/components/autocomplete). For an option that takes a file, use [Upload Preview](/components/upload-preview).

## Examples

### basic: Filling In a Command
