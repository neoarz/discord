An Incoming Call is for a call from a person, a group or a server channel. It has a button to dismiss the call and one to join it.

It is drawn where you place it. To show it over a page, put it in your own layer.

## Video Calls

Set `video` for a call with a camera. It adds a button to join with your camera, and one to preview it. When the preview button is clicked, set `preview` to show the picture of your camera.

```tsx
const [preview, setPreview] = useState<string>();

<IncomingCall name="neo" avatar="/neo.png" video preview={preview} onPreview={() => setPreview('/camera.png')} />
```

Set `cameraAvailable={false}` for someone without a camera. The text still says that it is a video call, but it can only be joined without video.

<Info>
While `onDismiss` is set, the Escape key calls it wherever the focus is. Remove the component in `onDismiss`: it does not hide itself.
</Info>

## Examples

### basic: Incoming Calls

### preview: Camera Preview

The window gets wide, with the picture of your camera behind the name and the buttons.
