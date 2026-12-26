import { type ReactNode } from 'react';
/** What someone did with the controls. `time` is in seconds, and `volume` goes from 0 to 1, with 0 for muted. */
export type MediaAction = {
    readonly type: 'play' | 'pause' | 'fullscreen' | 'download';
} | {
    readonly type: 'seek';
    readonly time: number;
} | {
    readonly type: 'volume';
    readonly volume: number;
};
export interface VideoPlayerProps {
    /** The URL of the picture that stands for the video. */
    poster: string;
    /** The width in pixels. A [Clip](/components/clip) is 550 wide without it. At 250 or less, the time is left out. */
    width?: number;
    /** The height in pixels. A Clip is 309 high without it. */
    height?: number;
    /** The length in seconds. It is written as `0:48`, or as `-:--` without it, while Discord does not know it yet. */
    durationSeconds?: number;
    /** How many seconds were already seen. It sets the time and the blue part of the line. */
    currentTime?: number;
    /** Up to which second the video is loaded, as a lighter part of the line. */
    loadedTime?: number;
    /** `idle` is before the first play: only a large play button. `playing` hides the controls until you point at the video. `paused` always shows them. */
    defaultState?: 'idle' | 'playing' | 'paused';
    /** Shows the controls as if the pointer is over the video, for screenshots. */
    hovered?: boolean;
    /** Draws the download button in the corner while you point at the video. A Clip has none without it. */
    downloadable?: boolean;
    /** Drawn over the picture and under the controls, such as a [ClipHeader](/components/clip#clip-header-structure). */
    children?: ReactNode;
    /** Called when you use the controls or the download button. */
    onAction?: (action: MediaAction) => void;
    /** Classes for the box. */
    className?: string;
}
export declare function VideoPlayer({ poster, width, height, durationSeconds, currentTime, loadedTime, defaultState, hovered, downloadable, children, onAction, className }: VideoPlayerProps): import("react").JSX.Element;
export interface VideoPlayerControlsProps {
    /** Draws the pause button in place of the play button. */
    playing: boolean;
    /** The time in seconds. A new value replaces the place someone picked on the line. */
    currentTime: number;
    /** Up to which second it is loaded, as a lighter part of the line. */
    loadedTime?: number;
    /** The length in seconds. Once the time reaches it, the play button becomes a replay button. */
    durationSeconds?: number;
    /** Draws the full screen button at the end. */
    fullscreen?: boolean;
    /** Writes the time and the length before the line. */
    showTime?: boolean;
    /** Called by the play and pause buttons, with the new value for `playing`. */
    onPlayingChange: (playing: boolean) => void;
    /** Called when someone picks a place on the line, changes the volume or wants the full screen. */
    onAction?: (action: MediaAction) => void;
    /** Classes for the bar. */
    className?: string;
}
export declare function VideoPlayerControls({ playing, currentTime, loadedTime, durationSeconds, fullscreen, showTime, onPlayingChange, onAction, className }: VideoPlayerControlsProps): import("react").JSX.Element;
export interface VideoPlayerVolumeProps {
    /** The volume it starts with, from 0 to 1. The icon changes below 0.5 and at 0. */
    defaultVolume?: number;
    /** Keeps the slider open, for screenshots. */
    open?: boolean;
    /** Classes for the box around the button and the slider. */
    className?: string;
    /** Classes for the button. */
    buttonClassName?: string;
    /** Classes for the box of the slider above the button. */
    sliderClassName?: string;
    /** Called with the new volume, from 0 to 1. A muted one is 0. */
    onChange?: (volume: number) => void;
}
export declare function VideoPlayerVolume({ defaultVolume, open, className, buttonClassName, sliderClassName, onChange }: VideoPlayerVolumeProps): import("react").JSX.Element;
export declare function formatMediaTime(seconds: number | undefined): string;
