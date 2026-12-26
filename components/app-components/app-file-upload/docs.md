An App File Upload is the field for files in a form that an app opens. Place it in an [App Field](/components/app-field) of a [Modal](/components/modal). For a file in Discord's own settings, use a [File Upload](/components/file-upload).

## Adding and Removing Files

The field reads the dropped or chosen files, but it does not keep them. Add them to `files` in `onSelect`, and take one out in `onRemove`.

```tsx
const [files, setFiles] = useState([]);
// Later, in what the component returns:
<AppFileUpload
  maxFiles={3}
  files={files}
  onSelect={(added) => setFiles([...files, ...added.map(({ name }) => ({ name }))])}
  onRemove={(index) => setFiles(files.toSpliced(index, 1))}
/>
```

When the files do not fit `maxFiles` or `fileTypes`, only `onReject` is called.

## App File Upload Limits

Discord allows up to 10 files in one field. The size limit is 10 MB, and higher in a server with enough Boosts. The field only writes `maxSize`, so check the size yourself.

## Examples

### basic: Empty, With Files and Full

### states: While Dragging, One File and an Error
