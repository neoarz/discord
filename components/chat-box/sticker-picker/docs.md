A Sticker Picker is the Stickers tab of the message box. It has a search bar, and icons at the left that jump to each section. Place it inside an [Expression Picker](/components/expression-picker).

## Sticker Sections

A section is one of three kinds.

| Kind | Set |
|---|---|
| A list of your own, such as Frequently Used | `icon` |
| A server | `server` |
| A pack | Neither; the `image`, or the first sticker, stands for it |

`STICKER_PICKER_PACKS` has the packs of Discord itself. Put your own sections before them.

```tsx
<StickerPicker
  sections={[
    {
      name: 'Game Night',
      server: { name: 'Game Night', iconUrl: '/game-night.png' },
      stickers: [{ name: 'Capybara', src: '/capybara.png' }],
    },
    ...STICKER_PICKER_PACKS,
  ]}
/>
```

- Set `canAdd` on a server where you can add stickers; without any, it shows one line that asks for them
- Set `needsBoosts` too when that line should offer Server Boosts
- Set `locked` on a server whose stickers need Nitro, and place locked sections next to each other

A locked section has one lock on its rail icon. Set `locked` on an individual sticker to draw a lock in a regular section. In search, move with the arrows and press Enter to choose a sticker. Alt-click a sticker you can send to call `onToggleFavorite`.

The picker offers Nitro in two places: in a bar while only locked sections are in view, and in place of everything when no section has a sticker. Follow both with `onNitroClick`.

## Examples

### basic: Servers and Packs

### empty: Without Stickers
