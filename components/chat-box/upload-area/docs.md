An Upload Area covers the chat while someone drags a file over it, and says where the file will go. It fills the closest box around it that has `position: relative`, so put it beside a [Chat](/components/chat) in one box.

It only draws the cover. Show it while a file is over your chat, and take it away when the file was dropped. The drag passes through it, so listen on the box around it.

```tsx
<div
  className="relative"
  onDragEnter={() => setIsDragging(true)}
  onDrop={() => setIsDragging(false)}
>
  <Chat>{messages}</Chat>
  {isDragging && <UploadArea destination="#game-night" />}
</div>
```

After the drop, the files stand above the text as an [Upload Preview](/components/upload-preview).

## Examples

### basic: Over a Chat

### instant: With Shift Held
