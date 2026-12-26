A Context Menu is the list of actions that a right click opens, on a message, a person or a server. Menus behind a button look the same.

It draws an open menu. To open it from a button, use it as the `content` of a [Popout](/components/popout). A click on an item closes the popout, except for items with a control or with `keepOpen`. Without a Popout, take the menu away in `onClose`.

The arrow keys move between the items, and Enter or Space clicks one.

## Structure

Put items straight into the menu, with a separator between those that do not belong together. A group adds a heading, and a line above it when something comes before it.

```tsx
<ContextMenu>
  <ContextMenuItem icon="pin">Pin Message</ContextMenuItem>
  <ContextMenuSeparator />
  <ContextMenuItem variant="danger">Delete Message</ContextMenuItem>
  <ContextMenuGroup label="Notifications">
    <ContextMenuItem type="checkbox">Mute Channel</ContextMenuItem>
  </ContextMenuGroup>
</ContextMenu>
```

A menu without items shows the small dancer that Discord draws there.

## Items With a Control

- A `checkbox` and a `switch` remember their own value. Set `defaultChecked` to start with one on
- To keep the value yourself, set `checked` and update it in `onClick`
- A `radio` always needs `checked`, because it does not know the other items

## Items That Copy

Set `copies` to the text, and a click puts it on the clipboard.

```tsx
<ContextMenuItem icon="link" copies="https://bored.rest/invite">Copy Link</ContextMenuItem>
```

## Submenus

Give the items of the second menu to `submenu`. It opens beside the item while you point at it, and with the right arrow key. The left arrow key goes back. With `submenu` alone, the item only has the arrow.

```tsx
<ContextMenuItem submenu={<><ContextMenuItem>For 1 Hour</ContextMenuItem><ContextMenuItem>For 8 Hours</ContextMenuItem></>}>
  Mute neo
</ContextMenuItem>
```

An item with a `submenu` can have its own `onClick`. Only then does a click on it close the menu.

## Rows That Are Not Items

`ContextMenuControl` holds a [Slider](/components/slider) under a label, or your own buttons. `ContextMenuInput` is a text field with a label.

## Menus From Data

`ContextMenuSections` draws the items and separators from lists. Place it inside a `ContextMenu`. An entry can be `false`, so you can leave items out with a condition.

```tsx
<ContextMenu>
  <ContextMenuSections
    onSelect={(label) => run(label)}
    sections={[
      [{ label: 'Reply', icon: 'arrow-angle-left-up' }, canPin && { label: 'Pin Message', icon: 'pin' }],
      [{ label: 'Delete Message', icon: 'trash', variant: 'danger' }],
    ]}
  />
</ContextMenu>
```

## Examples

### basic: Message Menu

### controls: Checkboxes, Radios and Switches

### details: Pictures, Hints and Badges

Everything that can stand before and after the text of an item.

### submenu: Submenu and Volume

The submenu stays open here because its item has `hovered`.
