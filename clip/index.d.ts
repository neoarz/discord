import type { User } from '../avatar/index.js';
import { type VideoPlayerProps } from '../video-player/index.js';
export interface ClipProps extends Omit<VideoPlayerProps, 'children' | 'clip'>, ClipHeaderProps {
}
export declare function Clip({ title, gameName, gameIcon, date, users, onGameOpen, onUserOpen, className, ...props }: ClipProps): import("react").JSX.Element;
export interface ClipHeaderProps {
    /** The name of the clip. An empty one is written as Untitled. */
    title?: string;
    /** The game or app, under the title. */
    gameName?: string;
    /** The URL of the small picture before `gameName`. It needs `gameName`. */
    gameIcon?: string;
    /** The time after the game, as you want it written, such as `Yesterday at 8:02 PM`. */
    date?: string;
    /** The people in the clip. The first four are drawn, the rest are a number. */
    users?: readonly User[];
    /** Called when the game is clicked. Without it, the game is not a button. */
    onGameOpen?: () => void;
    /** Called by the faces, and by the number after them without a person. */
    onUserOpen?: (user?: User) => void;
    /** Classes for the outer box. */
    className?: string;
}
export declare function ClipHeader({ title, gameName, gameIcon, date, users, onGameOpen, onUserOpen, className }: ClipHeaderProps): import("react").JSX.Element;
