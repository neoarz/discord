An Expression Picker draws only the frame and the tabs. Put the picker of the open tab inside: a [GIF Picker](/components/gif-picker), a [Sticker Picker](/components/sticker-picker) or an [Emoji Picker](/components/emoji-picker).

The buttons of a [Chat Box](/components/chat-box) open it. Discord then shows the tab you clicked.

## Changing Tabs

```tsx
const [tab, setTab] = useState<ExpressionPickerTab>('emoji');

<ExpressionPicker tab={tab} onSelect={setTab}>
  {tab === 'gif' && <GifPicker categories={categories} />}
  {tab === 'sticker' && <StickerPicker sections={STICKER_PICKER_PACKS} />}
  {tab === 'emoji' && <EmojiPicker sections={EMOJI_PICKER_SECTIONS} />}
</ExpressionPicker>
```

`tab` says which tab is open, and `onSelect` is called when you click another one. The window is 498 by 486 pixels. Change that with `className`. Use `tabs` to leave out GIFs or stickers. With `tabs={['emoji']}` the window is 396 pixels tall without the tab row.

## Parts for Your Own Picker

The emoji and sticker pickers are made of the parts below. You only need them to build another picker.

| Part | What it is |
|---|---|
| `ExpressionPickerRail` | The column of icons at the left. A `shortcut` jumps to a section by index and hides when it comes into view |
| `ExpressionPickerRailItem` | One icon in the rail, for a section |
| `ExpressionPickerRailSeparator` | The line between servers and other sections in the rail |
| `ExpressionPickerHeading` | The name of a section, which stays at the top while you scroll and folds the section |
| `ExpressionPickerLockedDivider` | The line with a lock above the sections that need Nitro |
| `ExpressionPickerNitroBar` | The offer of Nitro that slides over a list while only locked sections are in view |
| `ExpressionPickerNewBadge` | The green New label under the newest emoji of a server. `alignRight` moves it to the right of the row |
| `ExpressionPickerInspector` | The bar at the bottom, for what you point at |

## Examples

### basic: All Three Tabs
