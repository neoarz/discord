A Tab Bar switches between views. Discord uses a row of tabs in windows and headers, and a column of them as the sidebar of the settings.

It draws only the tabs, not what they open. Show the right view when `onSelect` is called. For the whole settings window, use a [SettingsView](/components/settings-view), which has a Tab Bar inside.

## Looks

| Look | Set |
|---|---|
| A line under the selected tab | Nothing, or `color="brand"` for a blue one |
| A filled box around the selected tab | `variant="pill"` |
| A gray line under all tabs, and a blue one that slides | `variant="rail"` |
| A sidebar | `orientation="vertical"` |

`variant`, `color` and `size` change nothing in a vertical bar.

## Headers and Separators

A vertical bar can have headings and lines between its tabs. They are items of `tabs` with their own `type`. Give a command such as Delete Server its own `onClick`. It gets a separate Tab stop and keeps the current page selected.

```tsx
<TabBar
  orientation="vertical"
  tabs={[
    { type: 'header', label: 'Game Night' },
    { value: 'profile', label: 'Server Profile' },
    { type: 'separator' },
    { value: 'delete', label: 'Delete Server', icon: 'trash', variant: 'danger', onClick: confirmDelete },
  ]}
/>
```

## Examples

### basic: Horizontal Tabs

### vertical: Settings Sidebar

A column with headings, lines, icons and a red button at the end.
