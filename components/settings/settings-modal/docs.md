The Settings Modal is the window behind the gear next to your name. It holds one [Settings Panel](/components/settings-panel) at a time.

The settings of a server or a channel look different: use a [Settings View](/components/settings-view) for them.

## Parts of the Window

```tsx
<SettingsModal user={neo} sections={SECTIONS} selected="Appearance">
  <SettingsPanel title="Appearance">
    <SettingsCategory title="Messages">
      <SettingsRow label="Show emoji reactions"><Switch defaultChecked /></SettingsRow>
    </SettingsCategory>
  </SettingsPanel>
</SettingsModal>
```

The window fills its parent, up to 1400 pixels wide. Give the parent or the modal a height, or the page does not scroll.

## Change the Page

The modal does not remember the open page. Keep it in your own state and draw the panel that belongs to it.

```tsx
const [page, setPage] = useState('Appearance');

<SettingsModal user={neo} sections={SECTIONS} selected={page} onSelect={setPage}>
  {page === 'Appearance' ? <AppearancePage /> : <AccountPage />}
</SettingsModal>
```

- The entry with the picture calls `onSelect` with `Profiles`
- Entries that are not pages, such as Log Out, call it too. Check for them before you change the page

## Categories in the Sidebar

Set `subItems` to list two or more named categories under the open page. A click scrolls to the [Settings Category](/components/settings-category) whose `title` is exactly the same, or whose `shortTitle` is, if it has one. The mark follows the page as you scroll. A jump leaves room for a sticky preview.

`defaultSubItem` marks one of them at first and scrolls to it. On a page that does not have that category, the first one is marked.

## Examples

### basic: Appearance
