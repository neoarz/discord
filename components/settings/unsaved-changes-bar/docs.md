The Unsaved Changes Bar appears at the bottom of a settings page as soon as something changes. Pass it as `unsavedChanges` to a [Settings Panel](/components/settings-panel) or a [Settings View](/components/settings-view), which put it in the right place.

The bar is always visible when you draw it. Leave it out when there is nothing to save.

## While Saving and After Mistakes

- Set `saving` until the changes are saved
- Set `error` when saving fails. It replaces the text
- Set `emphasized` when someone tries to leave the page without saving

```tsx
<UnsavedChangesBar saving={isSaving} error={error} emphasized={triedToLeave} onSave={save} onReset={reset} />
```

## Examples

### basic: States
