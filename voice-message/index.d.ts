import { type MediaAction } from '../video-player/index.js';
export interface VoiceMessageProps {
    /** How loud the recording is, as numbers from 0 to 1, evenly spread over its length. */
    waveform: readonly number[];
    /** The length in seconds. A longer recording is wider, up to 45 seconds. Without it, the time is `--:--`. */
    durationSeconds?: number;
    /** How many seconds were already heard. It colors the bars, and the time counts down. A new value replaces the place someone picked on the bars. */
    currentTime?: number;
    /** Starts as if it plays, on a blue background. */
    defaultPlaying?: boolean;
    /** Called when you use the controls. `speed` has the new `rate`, such as `1.5`. */
    onAction?: (action: MediaAction | {
        readonly type: 'speed';
        readonly rate: number;
    }) => void;
    /** Classes for the box. */
    className?: string;
}
export declare function VoiceMessage({ waveform, durationSeconds, currentTime, defaultPlaying, onAction, className }: VoiceMessageProps): import("react").JSX.Element;
export interface VoiceMessageWaveformProps {
    /** A live recording shows the newest values on the right. A finished preview stretches short waveforms to fit. */
    mode?: 'recording' | 'fluid';
    /** How loud the recording is, as numbers from 0 to 1. Too many are averaged, and missing ones are drawn as silence. */
    waveform: readonly number[];
    /** The length in seconds, which sets the width. Without it, the bars fill the space there is. */
    durationSeconds?: number;
    /** How much was already heard, from 0 to 1. Leave it out before the first play: then every bar has the same color. */
    progress?: number;
    /** Draws white bars, for a blue background. */
    playing?: boolean;
    /** Lets people click or drag on the bars to skip to a place. Called with that place, from 0 to 1. Pass it back as `progress`. */
    onSeek?: (progress: number) => void;
    /** Called when a pointer starts or finishes dragging the playback position. */
    onDraggingChange?: (dragging: boolean) => void;
    /** Classes for the bars. */
    className?: string;
}
export declare function VoiceMessageWaveform({ waveform, mode, durationSeconds, progress, playing, onSeek, onDraggingChange, className }: VoiceMessageWaveformProps): import("react").JSX.Element;
