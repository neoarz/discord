The User Panel shows your picture, name and status, with buttons for your microphone, sound and settings. It stands at the bottom left of the window, below the channels.

A click on your picture or name calls `onOpenProfile`. The effects of a `nameStyle` are those of a [Display Name](/components/display-name#display-name-effects), and the colors of a `nameplate` those of a [Nameplate](/components/nameplate).

Put the buttons inside it. A `menuLabel` adds the narrow arrow beside a button, and `onOptions` is called when you click it.

```tsx
<UserPanel user={neo} subtext="Online" hoverSubtext="neo">
  <UserPanelButton icon="microphone" label="Mute" menuLabel="Input Options" />
  <UserPanelButton icon="headphones" label="Deafen" menuLabel="Output Options" />
  <UserPanelButton icon="settings" label="User Settings" />
</UserPanel>
```

## Muted and Deafened

`muted` only makes a button red. Change its `icon` and `label` too:

| State | `icon` | `label` |
|---|---|---|
| Muted | `microphone-slash` | Unmute |
| Deafened | `headphones-slash` | Undeafen |

When you are deafened you are muted as well, so set both buttons.

The `label` is only the tooltip of these two. Screen readers always hear Mute or Deafen, with on or off after it.

## Green Tooltips

`notice` and `switchedDevice` open a green tooltip that stays until you remove the value. For `switchedDevice`, the text starts with "Output switched to" if the `icon` is one of the headphones, and with "Input switched to" for all others.

## Examples

### basic: Push to Talk

The ring on the microphone comes from `pushToTalk`.

### muted: Muted and Deafened Buttons

### nameplate: Nameplates

The first panel also has a `nameStyle`.

### quest: Quest Above the Panel
