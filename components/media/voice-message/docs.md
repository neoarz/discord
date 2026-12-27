A Voice Message is a recording that someone made in the chat box. Place it inside a [Message](/components/message). To draw the recording while it is being made, use a [Voice Recorder](/components/voice-recorder).

<Info>
It draws the player, but it does not play a sound. The buttons change how it looks and call `onAction`, as in the [Video Player](/components/video-player). It also gets a `speed` with the new `rate`. Set the time with `currentTime`, or click or drag on the bars.
</Info>

## Waveform

Each number in `waveform` is the loudness of one moment, from 0 for silence to 1. Use as many as you like: they are combined when there are more numbers than bars. With fewer numbers than bars, the rest is silent.

The bars fill the width that belongs to `durationSeconds`. `VoiceMessageWaveform` draws only the bars. Without `durationSeconds`, it fills its container. Add `onSeek` to let people skip to a place.

At the end the player stops, then resets the waveform and time after half a second. Play starts again at zero.

## Examples

### basic: New, Playing and Paused
