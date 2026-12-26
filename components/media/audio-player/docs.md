An Audio Player is what Discord draws for a sound file, such as an MP3. Place it inside a [Message](/components/message). For something recorded in the chat box, use a [Voice Message](/components/voice-message).

<Info>
It draws the player, but it does not load or play a sound. The buttons change how it looks and call `onAction`, the same as in the [Video Player](/components/video-player). `currentTime` sets the time.
</Info>

## Examples

### basic: Paused and Playing
