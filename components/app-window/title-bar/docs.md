A Title Bar is the top edge of the Discord window. It shows where you are, with arrows to go back on the left, and buttons for the inbox and help on the right.

Place it above everything else in the window. It draws the window buttons of macOS or Windows itself. The buttons of Windows call `onWindowAction`. The dots of macOS are only for show.

## Parts of a Title Bar

| Part | Where it goes |
|---|---|
| `TitleBarHistory` | In `history`, on the left |
| `TitleBarButton` | In the children, on the right |
| [Channel Tab Bar](/components/channel-tab-bar) | In `tabs`, in place of the title |

```tsx
<TitleBar title="Direct Messages" icon="clyde" history={<TitleBarHistory onBack={goBack} />}>
  <TitleBarButton icon="inbox" label="Inbox" />
  <TitleBarButton icon="circle-question" label="Help" />
</TitleBar>
```

For Windows, set `platform="windows"` on both the `TitleBar` and the `TitleBarHistory`. The first changes the window buttons. The second positions the arrows and search button and sets the shortcuts in their tooltips.

## Examples

### basic: macOS

### windows: Windows

A button that is open, updates that are ready or downloading, and the higher bar of `size="lg"`.
