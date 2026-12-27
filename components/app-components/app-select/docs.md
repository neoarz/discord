An App Select lets people choose from a list in an app's message or form. For a select in Discord's own settings, use a [Select](/components/select).

In a [Message](/components/message) or a [Container](/components/container), place it directly or in an [Action Row](/components/action-row). In a form, place it in an [App Field](/components/app-field), where it fills the width.

## Selected Options

The component keeps the selection itself. Set what is selected at first with `defaultValue`: the `value` of an option, or its `label` when it has no `value`. To keep the selection yourself, set `value` and change it in `onChange`.

`onChange` always gives you an array, also for a single option. After the selection is cleared, the array is empty.

```tsx
<AppSelect
  multiple
  maxValues={2}
  defaultValue={['news', 'events']}
  onChange={(channels) => save(channels)}
  options={[
    { value: 'news', label: 'Announcements' },
    { value: 'events', label: 'Events' },
    { value: 'polls', label: 'Polls' },
  ]}
/>
```

The menu shows five options at once and scrolls for the rest.

## People, Roles and Channels

`AppSelectSearch` is the other kind of menu, where Discord fills in the people, roles or channels of the server. You can type in its field to find one. You still pass the `options` yourself, and the fields of an option decide its picture.

| Option | Fields |
|---|---|
| A person | `avatar`, with `status` for the dot and `username` for the gray name |
| A role | `roleColor` or `roleIcon`, with `memberCount` |
| A channel | `channelType`, one of the types of a [Channel Icon](/components/channel-icon) |

```tsx
<AppSelectSearch
  multiple
  options={[
    { value: '1', label: 'neo', username: 'neo', avatar: '/neo.png', status: 'online' },
    { value: '2', label: 'Moderator', roleColor: '#e67e22', memberCount: 4 },
  ]}
/>
```

The menu searches in `options` itself. To load others while someone types, use `onSearch` and `optionsLoading`.

## App Select Limits

Discord enforces these limits when your app sends the select. The component accepts more.

| Field | Limit |
|---|---|
| `options` | 25 options |
| `placeholder` | 150 characters |
| `label` of an option | 100 characters |
| `description` of an option | 100 characters |
| `maxValues` | 25 |

## Examples

### basic: Closed

### open: Open Menu

With `open` and `multiple`. The selected option is a tag in the field.

### people-and-roles: People and Roles

A click on a tag removes it. From an empty search box, press Left to focus the last tag. Move between tags with Left and Right, and remove one with Backspace or Delete.

### channels: Channels
