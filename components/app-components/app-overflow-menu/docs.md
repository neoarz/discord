An App Overflow Menu keeps the actions that do not fit as [Buttons](/components/button). Place it at the end of an [Action Row](/components/action-row), or in the `accessory` of a [Section](/components/section).

## Actions

Its children are the items of a [Context Menu](/components/context-menu). These fields draw what an app can set.

| In Discord's API | Here |
|---|---|
| `label`, `description`, `emoji` | The children, `subtext` and `emoji` of a `ContextMenuItem` |
| The Danger style | `variant="danger"` |
| A link | `icon="link-external-small"`, and open the address in `onClick` |
| An action that waits for the app | `loading`, with `keepOpen` so that the menu stays |
| A group | A `ContextMenuGroup` with its `label` |

While an action is loading, only links work. The menu closes when the action finishes.

Discord allows up to 8 actions in one menu, counted over all groups.

## Examples

### basic: In a Section
