The widget is made for a page outside of Discord, so it has its own older colors.

It is 350 by 500 pixels, as Discord makes it. Change that with `className`.

Place a ServerWidgetChannel for each voice channel inside it, then one ServerWidgetMembers with everyone who is online. Someone in a voice channel is in both lists.

```tsx
<ServerWidget onlineCount={128}>
  <ServerWidgetChannel name="Lounge">
    <ServerWidgetItem user={neo} muted />
  </ServerWidgetChannel>
  <ServerWidgetMembers>
    <ServerWidgetItem user={neo} status="online" activity="Skylands" />
  </ServerWidgetMembers>
</ServerWidget>
```

## Examples

### basic: Members Online

### loading: Loading
