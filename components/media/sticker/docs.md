A Sticker is a large picture sent on its own or below the text of a [Message](/components/message). Point at it to see its name.

A click on a sticker opens its details. For a sticker from one of Discord's packs, that is a `StickerPackPopout`. For a sticker from a server, it is an [Emoji Popout](/components/emoji-popout) with `type="sticker"`.

## Open the Details

Place the sticker in a [Popout](/components/popout), inside an element of its own. The popout uses that element to find its place.

```tsx
<Popout content={<StickerPackPopout name="Wave" packName="Wumpus Beyond" images={images} />}>
  <span className="inline-block"><Sticker name="Wave" src="/stickers/wave.png" /></span>
</Popout>
```

## Examples

### basic: In a Message

### pack: Sticker Pack

The details of a sticker, and of one whose pack is no longer available.
