A Select is a box that opens a list of options. It is the one in Discord's own windows and settings. For the menu that an app adds to a message or form, use an [App Select](/components/app-select).

Place it inside a [Field](/components/field), or in a [Settings Row](/components/settings-row) with `type="select"`. If the list is long, a [Combobox](/components/combobox) lets people search it.

## Reading the Choice

`onChange` always gives you an array, even for a single choice. When someone clears the selection, the array is empty.

```tsx
const [role, setRole] = useState<string>();
<Select
  options={[{ label: 'Admin', value: 'admin' }, { label: 'Player', value: 'player' }]}
  value={role ?? []}
  onChange={([next]) => setRole(next)}
/>
```

With one choice, leaving the open list with Tab or a click elsewhere takes the highlighted option, as in Discord. Escape closes the list without a change.

## Loading

`loading` shows moving dots until you have the options. Discord draws them almost white, so in the light theme the list looks empty.

## Groups

Options with the same `group` stand under one heading. Keep them next to each other in the array, or the heading is drawn twice.

```tsx
options={[
  { label: 'neo', avatar: '/avatars/neo.webp', group: 'Online' },
  { label: 'alex', avatar: '/avatars/2.png', group: 'Offline' },
]}
```

## The List Alone

`SelectList` is the list without the box, for choices that are always in view. It keeps nothing: change `selected` in `onPick`.

```tsx
<SelectList id="roles" options={ROLES} selected={roles} activeIndex={null} usesMouse onPick={({ label }) => setRoles([label])} />
```

## Examples

### basic: States

### open: Open Lists

One choice, and several choices with groups, pictures and a description.
