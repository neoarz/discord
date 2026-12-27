An Upload Preview shows the picture or the file icon, the name, and buttons to change or remove the file. Put one or more in an `UploadPreviewList`, and pass that to `attachments` of a [Chat Box](/components/chat-box).

## Files and Buttons

```tsx
<ChatBox
  attachments={
    <UploadPreviewList>
      <UploadPreview name="map.png" src="/map.png" alt="The new map" />
      <UploadPreview name="rules.pdf" />
    </UploadPreviewList>
  }
/>
```

Set `src` only for pictures and videos. Click a hidden picture to reveal it. Click it again to call `onOpen`. For the buttons in the corner, update `spoiler` in `onSpoilerChange`, and take the file out of the list in `onRemove`.

## Files for a Command

An option of a slash command can be a file. Draw an `UploadPreviewDrop` while it is empty. Once there is a file, replace it with an Upload Preview that has the same `optionName`.

A drop area does not read files. Open the file dialog in `onBrowse`, listen to the drag events yourself, and set `selected` while a file is over it.

## Examples

### basic: Files in the Message Box

### clip-and-small: Clip and Small Files

### command-option: Option of a Command

Empty, with a file dragged over it, and filled in.
