An Emoji Picker is the grid you choose an emoji from, with a search bar, a skin tone, and icons at the left that jump to each section.

For the message box, place it inside an [Expression Picker](/components/expression-picker). For the reactions of a message, set `type="reaction"` and use it alone.

## Sections

Each section is a group of emoji with a heading. Discord starts with favorites and frequently used emoji, then your servers, then its own emoji. `EMOJI_PICKER_SECTIONS` has that last part ready.

```tsx
const sections = [
  { name: 'Frequently Used', icon: 'clock', emoji: [{ value: '🎉', name: 'tada' }] },
  {
    name: 'Game Night',
    server: { name: 'Game Night', iconUrl: '/game-night.png' },
    emoji: [{ value: '/capybara.png', name: 'capybara' }],
  },
  ...EMOJI_PICKER_SECTIONS,
];

<EmojiPicker sections={sections} onSelect={(emoji, value) => insert(value)} />
```

- Give a section an `icon` or a `server`, not both
- Set `locked` on a section for a group that needs Nitro. Set it on an individual emoji to draw a lock in a regular section
- Place locked sections next to each other, because the line with the lock stands above the first one
- While only locked sections are in view, a bar offers Nitro; follow its button with `onNitroClick`

Set `showAddEmoji={false}` in direct messages. For the trophy row, put a separate section with `top` and `server` before Favorites. Give up to three emoji `tag: 'new'` for the green box. Include the full server section after Frequently Used.

Use arrow keys in search to move through the grid. Enter picks an emoji. Shift keeps the picker open by passing `false` as the third argument to `onSelect`. Alt-click calls `onToggleFavorite` instead.

## Emoji Picker Skin Tones

| Name | Skin tone |
|---|---|
| `none` | Yellow, the normal color |
| `light` | Light |
| `medium-light` | Medium light |
| `medium` | Medium |
| `medium-dark` | Medium dark |
| `dark` | Dark |

The skin tone only changes emoji with `skinTones`. `onSelect` gives you the emoji without it, and its `value` in that skin tone after it.

## Super Reactions

With `type="reaction"` a round button turns on Super Reactions. Keep its state yourself:

```tsx
<EmojiPicker
  type="reaction"
  sections={sections}
  superReaction={superReaction}
  onSuperReactionChange={setSuperReaction}
/>
```

## Skin Tones Alone

`EmojiPickerSkinTones` is the hand beside the search bar. Use it alone when you build your own picker.

## Examples

### basic: In the Message Box

### reactions: For Reactions

The list of skin tones open, a search, a search without results, and Super Reactions.

### locked: Servers that Need Nitro

The second picker has nothing else in view, so the bar that offers Nitro is up.
