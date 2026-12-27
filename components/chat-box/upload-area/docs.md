An Upload Area covers the chat while someone drags a file over it, and says where the file will go. It fills the closest box around it that has `position: relative`, so put it beside a [Chat](/components/chat) in one box.

It only draws the cover. Show it while a file is over your chat, and take it away when the file was dropped. The drag passes through it, so listen on the box around it.

```tsx
const [isDragging, setIsDragging] = useState(false);
const timer = useRef<number | undefined>(undefined);
useEffect(() => () => window.clearTimeout(timer.current), []);

function hide() {
  window.clearTimeout(timer.current);
  setIsDragging(false);
}

function drag(event: React.DragEvent<HTMLDivElement>) {
  if (!event.dataTransfer.types.includes('Files')) return;
  event.preventDefault();
  event.stopPropagation();
  setIsDragging(true);
  window.clearTimeout(timer.current);
  timer.current = window.setTimeout(hide, 1000);
}

<div
  className="relative"
  onDragEnter={drag}
  onDragOver={drag}
  onDragLeave={(event) => {
    if (!(event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget))) hide();
  }}
  onDrop={(event) => {
    event.preventDefault();
    event.stopPropagation();
    hide();
    addFiles(event.dataTransfer.files);
  }}
>
  <Chat>{messages}</Chat>
  {isDragging && <UploadArea destination="#game-night" />}
</div>
```

After the drop, the files stand above the text as an [Upload Preview](/components/upload-preview).

## Examples

### basic: Over a Chat

### instant: With Shift Held
