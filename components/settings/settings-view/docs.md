A Settings View has the list of pages on the left, the open page in the middle and a round close button on the right. It fills its parent, in Discord the whole window.

Your own settings are in a window instead: use a [Settings Modal](/components/settings-modal) for them.

## Parts of a Page

Start the page with a `SettingsViewHeader`. Put fields that belong together in a `SettingsViewFieldSet`, and give each [Settings Row](/components/settings-row) in it `flush`, because the field set already sets the space between them.

```tsx
<SettingsView title="Game Night" tabs={TABS} selected="overview">
  <SettingsViewHeader title="Overview" />
  <SettingsViewFieldSet title="Messages">
    <SettingsRow flush label="Send a message when someone joins"><Switch /></SettingsRow>
  </SettingsViewFieldSet>
</SettingsView>
```

## Narrow Places

When the Settings View itself is narrower than 780 pixels, the list takes 30% of the width and the close button lies over the page, as in a small Discord window.

## The List of Pages

`tabs` are the tabs of a vertical [Tab Bar](/components/tab-bar). To change the page, keep the open one in your own state.

```tsx
<SettingsView tabs={TABS} selected={page} onSelect={setPage} />
```

Entries such as Delete Channel also call `onSelect`. For a left column of your own, set `sidebar`.

## Settings View Sizes

| Name | Space around the page |
|---|---|
| `default` | On all sides |
| `wide` | On all sides, but only a little on the right |
| `minimal` | Only on the right |
| `fluid` | None, and the page is as wide as the window allows |

## Examples

### channel: Channel Settings
