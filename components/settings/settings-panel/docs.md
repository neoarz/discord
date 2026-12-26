A Settings Panel is the right side of a [Settings Modal](/components/settings-modal). It holds one or more [Settings Categories](/components/settings-category) and draws a line between them.

The page scrolls under the title bar when its parent has a height. Without one, it is as tall as its content.

## Pages Inside Pages

Set `path` for a page that people open from another page. The titles in it become links, and `onNavigate` tells you which one was clicked.

```tsx
<SettingsPanel title="Multi-Factor Authentication" path={['Account']} onNavigate={setPage} />
```

## Unsaved Changes

Pass an [Unsaved Changes Bar](/components/unsaved-changes-bar) as `unsavedChanges` while something has changed, and nothing when all is saved.

```tsx
<SettingsPanel title="Account" unsavedChanges={hasChanges && <UnsavedChangesBar onSave={save} onReset={reset} />} />
```

## Examples

### basic: Page With Unsaved Changes

### nested: Nested Page
