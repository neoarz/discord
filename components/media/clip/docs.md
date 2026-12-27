A Clip is a short recording of a game or a stream. Place it inside a [Message](/components/message). It is a [Video Player](/components/video-player) with a `ClipHeader` over the top, and takes the fields of both.

With focus on the clip, press Space or K to play or pause, J or Left to go back ten seconds, and L or Right to skip ten seconds. M toggles mute and F toggles full screen.

The title and the game fade out while the clip plays, and come back when you point at it. The people stay. The timeline sits above the controls. Click the time to switch between elapsed and remaining time. Set `downloadable={false}` to hide Download beside the full screen button.

<Info>
Like the Video Player, it draws a picture and does not play a video.
</Info>

## Examples

### basic: Clips

The second clip has no title and more than four people.
