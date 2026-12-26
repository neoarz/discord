A Quest Bar offers a quest above your user panel, and later shows how far you are. It opens while you point at it or when it has the focus. With the keyboard, the focus then moves to its first button. `QuestBarActivity` is a quest for the game you play right now.

Place either one in the `above` field of a [User Panel](/components/user-panel).

```tsx
<UserPanel
  user={{ name: 'neo', avatar: '/neo.png' }}
  above={
    <QuestBar name="Fortnite" logo="FORTNITE" image="/fortnite.png" description="Play Fortnite for 15 minutes." />
  }
/>
```

## States

| State | Closed | Open |
|---|---|---|
| `available` | The reward, the logo and "Get Reward!" | The description and a button to accept |
| `accepted` | A ring with your progress | The description, and a button or video if you set one |
| `completed` | "Quest Completed!" and "Claim Reward" | The same, it does not open |

The Quest Bar does not change its state. Set `state` to `accepted` when `onClick` is called, and then update `progress`.

## Quests on a Console

An open accepted quest shows its children under your progress. Discord first asks for the platform with `QuestBarPlatforms`. For a console, it then lists what is missing in `QuestBarSteps`, with a `QuestBarLaunchCheck` inside while the game was not found. `QuestBarNotice` is for a quest that cannot go on here.

```tsx
<QuestBar name="Fortnite" logo="FORTNITE" image="/fortnite.png" description="Play Fortnite for 15 minutes." state="accepted" onBack={choosePlatform}>
  <QuestBarSteps
    steps={[
      { label: 'Connect your console to your Discord account', done: true },
      { label: 'Launch Fortnite on your connected console' },
      { label: 'Play for 15 minutes' },
    ]}
  >
    <QuestBarLaunchCheck gameName="Fortnite" />
  </QuestBarSteps>
</QuestBar>
```

## Examples

### basic: All States

### expanded: Open

With `defaultExpanded`. The first one gives more Orbs with Nitro, and the last one has a video to watch.

### console: Platform, Steps and Notice

The choice of a platform, the steps for a console, and a quest that needs the desktop app.
