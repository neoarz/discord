A Voice Panel shows the voice channel or call you are in, how good the connection is, and a button to leave.

Place it in the `above` field of a [User Panel](/components/user-panel), so that both share one box. Inside it goes a `VoicePanelActions` with one `VoicePanelAction` for each button.

```tsx
<UserPanel
  user={{ name: 'neo', avatar: '/neo.png' }}
  above={
    <VoicePanel channelName="Lounge" serverName="Game Night" ping={24}>
      <VoicePanelActions>
        <VoicePanelAction icon="video" label="Turn On Camera" />
        <VoicePanelAction icon="screen-arrow" label="Share Your Screen" />
      </VoicePanelActions>
    </VoicePanel>
  }
/>
```

Pass the other people in the call as `users` to show their pictures between the connection and the actions. If they do not fit, Show All Users expands the list.

## Voice Panel Statuses

| Name | Text | Color |
|---|---|---|
| `connected` | Voice Connected | Green |
| `video-connected` | Video Connected | Green |
| `connecting` | RTC Connecting | Yellow |
| `starting` | Connecting | Yellow |
| `authenticating` | Authenticating | Yellow |
| `waiting` | Waiting for Voice Server | Yellow |
| `checking-route` | Checking Route | Yellow |
| `dtls-connecting` | DTLS Connecting | Yellow |
| `rtc-disconnected` | RTC Disconnected | Red |
| `no-route` | No Route | Red |
| `disconnected` | Disconnected | Red |

The signal is drawn only for the two green ones. While you point at the text, it changes to "Voice Details" or "Video Details".

## Calls on Another Device

Set `deviceName` when the call runs on another device, such as your phone. The panel then shows the channel, the name of the device and a button to move the call here. The status, the other buttons and the children are not drawn.

## Examples

### basic: Above a User Panel

### states: Connection States

A weak and a bad signal, a connection that is starting, one that failed, and a video call in direct messages.

### noise-suppression: Noise Suppression Turned Off

Discord does this when Krisp needs too much of your computer.
