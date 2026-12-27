An attachment is a file that someone added to a message. `Attachment` draws the card of a file, `AttachmentText` the first lines of a text or code file, and `AttachmentImage` a picture. Place them inside a [Message](/components/message).

For a video, a sound or a recording, use [Video Player](/components/video-player), [Audio Player](/components/audio-player) or [Voice Message](/components/voice-message). To place several pictures in a grid, use [Media Gallery](/components/media-gallery).

## Uploads

`progress`, `preparing` and `failed` turn the card of a file into an upload. An upload has no corner buttons, so `actions` has no effect.

| Set | To draw |
|---|---|
| `progress={64}` | The size and a bar |
| `progress={100}` | The word Processing |
| `preparing={{ done: 1, total: 3 }}` | How many files are ready, such as Processing (1/3) |
| `failed` | The words Upload Failed |

The text of the message is dimmed while its files upload. Set `state="sending"` on the [Message](/components/message) for that.

## Text Files

Pass the text as `content`. Six lines are drawn, and a button opens up to 100. The ending of `name` picks the colors, as the language of a [Code Block](/components/code-block) does.

For a Markdown preview, draw the visible lines and the notice about the rest separately. A fixed React node stays the same when expanded.

```tsx
<AttachmentText
  name="notes.md"
  fileSize="54 KB"
  content={notes}
  bytesLeft="4 KB"
  rendered={(text, remainder) => (
    <>
      <Markdown>{text}</Markdown>
      {remainder && <span className="block text-[14px]/[18px] font-normal text-dc-text-subtle">{remainder}</span>}
    </>
  )}
/>
```

The menus of the two buttons at the end are your own. Pass what they open as `languageMenu` and `moreMenu`, such as a [Context Menu](/components/context-menu).

## Pictures

A picture is at most 550 pixels wide and 350 high. When it does not load, `AttachmentImageError` takes its place. Set `height` as well as `width`, so that this box has the shape of the picture.

## Corner Buttons

`edit`, `delete` and `download` are drawn in the order you list them. A file has a download button without `actions`, and a picture has none. The buttons only call `onAction`, so the download itself is up to you.

## Examples

### file: Files

### text-file: Text and Code

The second file starts open.

### photo: Picture

A picture with its corner buttons and the ALT button.

### uploading: Files Being Uploaded

From top to bottom: uploading, processing, getting several files ready, and failed.
