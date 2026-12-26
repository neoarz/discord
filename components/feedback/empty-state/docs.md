An Empty State explains why there is nothing to see: no banned members, no search results, no friends online. It fills its parent and stands in the middle of it.

Place it where the list would be, for example inside a [Settings Panel](/components/settings-panel). To say that content is still coming, use a [Skeleton](/components/skeleton) or a [Spinner](/components/spinner).

## Pictures for Both Themes

A picture for a dark theme often looks wrong in the light one. Set `imageLight` to the one for the light theme, and set `imageWidth` and `imageHeight`, so that the text does not jump when the picture loads.

```tsx
import noBans from 'discord-ui/assets/no-bans';
import noBansLight from 'discord-ui/assets/no-bans-light';

<EmptyState image={noBans} imageLight={noBansLight} imageWidth={256} imageHeight={212} title="No Bans" />
```

Without `imageLight`, `image` is drawn in every theme.

## Examples

### basic: No Bans
