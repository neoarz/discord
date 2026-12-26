An Activity Line stands under the name of a person. Use it as the `subtext` of a [User Panel](/components/user-panel) or of a friend in a [Mutual List](/components/mutual-list).

## Activity and Status Together

The activity comes first, then a dot, then the status in `emoji` and `text`. At size `xs` there is little room, so with a `text` only the icon of the activity is left.

```tsx
<ActivityLine activity="Minecraft" />
<ActivityLine activity="Minecraft" text="Building a castle" />
```

The first line shows an icon and the word Minecraft. The second shows the icon, a dot and "Building a castle".

## Examples

### basic: Activities and Statuses
