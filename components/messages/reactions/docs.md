Place Reactions inside a [Message](/components/message). They always come after its other content. A [Forum Post](/components/forum-post) shows them too.

They keep your own clicks themselves: a click adds or removes your reaction and changes the count. `selected` counts until you click that emoji. To save a click, use `onToggle`.

## Add a Reaction

`picker` is what the button at the end opens. Pass the chosen emoji to `add`.

```tsx
<Reactions
  reactions={[{ emoji: '🍕', count: 2 }]}
  picker={(add) => <EmojiPicker type="reaction" sections={EMOJI_PICKER_SECTIONS} onSelect={(_, value) => add(value)} />}
/>
```

## Who Reacted

Point at an emoji to see who used it. This tooltip needs both `name` and `count`. List a few people in `userNames`, and the rest of the count becomes "14 others".

```tsx
<Reactions
  reactions={[
    { emoji: '👍', name: 'thumbsup', count: 16, selected: true, userNames: ['neo', 'sam'] },
    { emoji: '🍕', count: 4 },
  ]}
/>
```

- Count yourself in `count` when `selected` is set
- An emoji disappears when its count reaches 0

- A click on this tooltip calls `onViewAll` with the emoji

## Super Reactions

A Super Reaction glows in the color of its emoji. Set `superColor` to the main color of the emoji, and the shades for each theme are made from it. The same emoji can be in the list a second time without it.

The tooltip also has "Add Super Reaction". With `hasNitro={false}` it has a button to get Nitro.

## Examples

### basic: Reactions

### states: Large Counts and Read Only

The second message uses `readOnly` to disable reactions and hide the tooltip and the add button.

### super: Colors of a Super Reaction

Point at one to see who sent it.
