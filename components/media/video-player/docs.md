A Video Player is what Discord draws for a video file. Place it inside a [Message](/components/message).

<Info>
It draws the player over a picture, but it does not load or play a video. The buttons change how it looks and call `onAction`. `currentTime` sets the time.
</Info>

`VideoPlayerControls` is the bar at the bottom, and `VideoPlayerVolume` the volume button with its slider. [Audio Player](/components/audio-player) and [Voice Message](/components/voice-message) use them too.

## Play a Real Video

`onAction` gets an object with the `type` of the click: `play`, `pause`, `seek`, `volume`, `fullscreen` or `download`. A `seek` has the new `time`, and a `volume` the new `volume`. Pass them to your own `<video>`, and give its time back in `currentTime`.

When the clock reaches `durationSeconds`, the player stops. Replay sends a seek to zero before play. The `volume` value already includes the volume curve.

Focus the player to use Space for play and pause, Left and Right to seek five seconds, or 0 through 9 to play from that tenth of the video. These keys work on audio files too.

## Use the Controls Alone

`VideoPlayerControls` does not remember if it plays. Keep that in your own state.

```tsx
const [playing, setPlaying] = useState(false);
// Later, in what the component returns:
<VideoPlayerControls playing={playing} onPlayingChange={setPlaying} currentTime={12} durationSeconds={48} />
```

## Examples

### basic: Before and During Play
