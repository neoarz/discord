A Settings Category is one part of a settings page, such as Theme or Messages. Place one or more inside a [Settings Panel](/components/settings-panel), and fill them with [Settings Rows](/components/settings-row).

## How the Parts Fit Together

Rows can stand directly in the category, or in one of the groups.

```tsx
<SettingsPanel title="Notifications">
  <SettingsCategory title="Sounds">
    <SettingsRow label="Mute all sounds"><Switch /></SettingsRow>
    <SettingsCategoryFieldSet title="Play a sound when...">
      <SettingsRow label="A friend comes online"><Switch /></SettingsRow>
    </SettingsCategoryFieldSet>
  </SettingsCategory>
</SettingsPanel>
```

| Group | Used for |
|---|---|
| `SettingsCategoryFieldSet` | Rows that answer one question |
| `SettingsCategoryList` | A long list with lines between the rows. `visibleCount` folds the end of it |
| `SettingsCategoryAccordion` | Settings that few people need, folded behind one row |
| `SettingsCategorySplit` | Two controls beside each other |
| `SettingsCategoryCard` | A setting with the settings that depend on it |
| `SettingsCategoryRelated` | Links to other pages, at the end of the category |

## Folded Rows

A SettingsCategoryList names the rows it folds. Set both names, since only one row can be left to fold.

```tsx
<SettingsCategoryList visibleCount={3} itemName="sounds" singleItemName="sound">
```

## Names in the Sidebar

A [Settings Modal](/components/settings-modal) finds a category by its `title` when someone clicks it in the sidebar. If the sidebar uses another name, set that name as `shortTitle`.

## Information Beside the Description

Set `info` to the fields of a [Popover](/components/popover) to explain more. It opens when you point at the icon after the `description`, or when you select the icon with the keyboard.

```tsx
<SettingsCategory title="Clips" description="Save the last moments of a stream." info={{ title: 'What are Clips?', children: 'Short videos that you can share.' }} />
```

## Popover Gradients

The `gradient` of `info` colors the top of the popover.

| Name | Colors |
|---|---|
| `purple` | Purple |
| `blue` | Blue |
| `green` | Green |
| `pink` | Pink |
| `nitro-pink` | Pink to blue |
| `nitro-green` | Green to blue |

## Examples

### basic: Title, Notice and Related Settings

### groups: Groups

A field set, two controls side by side, a list that folds after two rows, and a card.

### accordion: Accordion

The same accordion closed and open.
