export interface VoiceRecorderProps {
    /** How loud the recording is over time: numbers from 0 to 1, evenly spread. */
    waveform: readonly number[];
    /** The length as you want it written, such as `0:07`. It does not count up. */
    duration: string;
    /** `recording` has a stop button and a red dot. `recorded` has a play button in place of it. */
    state?: 'recording' | 'recorded';
    /** How much you have listened to, from 0 to 1. Only used when `state` is `recorded`. */
    progress?: number;
    /** Starts with a pause button in place of play. Only used when `state` is `recorded`. */
    defaultPlaying?: boolean;
    /** Controls playback of a finished recording. Set false when playback ends. */
    playing?: boolean;
    /** Blinks the time red. Defaults to the final 30 seconds of a recording. */
    nearLimit?: boolean;
    /** Called by the play and pause button with `true` when it starts to play. The button changes its icon itself. */
    onPlayingChange?: (playing: boolean) => void;
    /** Called with the picked place, from 0 to 1, when someone clicks or drags on the bars of a finished recording. The bars follow it themselves. */
    onSeek?: (progress: number) => void;
    /** Called by the stop button. Change `state` to `recorded` then. */
    onStop?: () => void;
    /** Called by the trash button. */
    onDelete?: () => void;
    /** Called by the send button. */
    onSend?: () => void;
    /** Classes for the row. */
    className?: string;
}
/** Pass it to `voiceRecorder` of a ChatBox. */
export declare function VoiceRecorder({ waveform, duration, state, progress, defaultPlaying, playing, nearLimit, onPlayingChange, onSeek, onStop, onDelete, onSend, className }: VoiceRecorderProps): import("react").JSX.Element;
