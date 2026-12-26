import { type MediaAction } from '../video-player/index.js';
export interface AudioPlayerProps {
    /** The file name with its ending, such as `night-drive.mp3`. */
    name: string;
    /** Where the name links to. */
    href?: string;
    /** The size as you want it written, such as `3.42 MB`. */
    fileSize: string;
    /** The length in seconds. It is written as `3:14`, or as `-:--` without it. */
    durationSeconds?: number;
    /** How many seconds were already heard. It sets the time and the blue part of the line. */
    currentTime?: number;
    /** Up to which second the file is loaded, as a lighter part of the line. */
    loadedTime?: number;
    /** Starts with the pause button in place of the play button. */
    defaultPlaying?: boolean;
    /** Shows the download button as if the pointer is over the player, for screenshots. */
    hovered?: boolean;
    /** Called when you use the controls or the download button. */
    onAction?: (action: MediaAction) => void;
    /** Classes for the box. Add `mt-2` to keep it away from the text of a message. */
    className?: string;
}
export declare function AudioPlayer({ name, href, fileSize, durationSeconds, currentTime, loadedTime, defaultPlaying, hovered, onAction, className }: AudioPlayerProps): import("react").JSX.Element;
