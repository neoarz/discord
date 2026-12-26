A File Upload opens the file window of the computer and then shows the names of the chosen files. Discord uses it to add a sound or a sticker to a server.

It uploads nothing by itself. Take the files from `onSelect`. For a picture that people should see, use an [Image Upload](/components/image-upload).

## Which Files

It is a normal file input, so `accept` and `multiple` work as in HTML. Set `aria-invalid` to draw it in red.

```tsx
<FileUpload accept="audio/*" placeholder="Choose a sound" onSelect={([sound]) => upload(sound)} />
```

## Examples

### basic: States
