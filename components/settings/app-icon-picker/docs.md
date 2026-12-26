The App Icon Picker is on the Appearance page of user settings. Place it in a [Settings Category](/components/settings-category).

Each icon is a tile from the [Theme Picker](/components/theme-picker), with its name in a tooltip. The picker remembers the selected icon itself: set the first one with `defaultValue` and listen with `onSelect`.

## Your Own Icons

Pass `icons` to change the list. Discord's own are exported, so you can add to them.

```tsx
import { APP_ICON_PICKER_ICONS, AppIconPicker } from '@/components/discord/app-icon-picker';

<AppIconPicker icons={[...APP_ICON_PICKER_ICONS, { name: 'Game Night', image: '/images/servers/game-night.webp' }]} />
```

## Examples

### basic: Discord's Icons
