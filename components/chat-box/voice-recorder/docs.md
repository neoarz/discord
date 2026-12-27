A Voice Recorder is what the message box turns into while you record a voice message. Pass it to `voiceRecorder` of a [Chat Box](/components/chat-box), where it takes the place of the text and all buttons.

For a voice message that was sent, use [Voice Message](/components/voice-message).

## Recording and Listening

The recorder only draws. You record the sound, and pass the `waveform` and `duration` as they grow. Change `state` to `recorded` when `onStop` is called, so you can listen before you send.

```tsx
<ChatBox
  voiceRecorder={
    <VoiceRecorder
      waveform={waveform}
      duration="0:07"
      state={state}
      onStop={() => setState('recorded')}
      onSend={send}
    />
  }
/>
```

The play button changes its icon itself, or you can control it with `playing`. Set it to false on completion. Starting a new recording resets the local playback and seek position. Play or pause the sound in `onPlayingChange`, and pass how far it is as `progress`. `onSeek` tells you when someone clicked or dragged on the bars to skip.

## Examples

### basic: States
