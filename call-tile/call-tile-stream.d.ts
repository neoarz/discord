import type { User } from '../avatar/index.js';
import { type CallTileFrameProps } from './call-tile-frame.js';
export interface CallTileStreamProps extends CallTileFrameProps {
    /** The person who shares the screen. */
    user: User;
    /** The URL of a picture of the shared screen. It is dark until you watch. */
    image?: string;
    /** The resolution and frame rate before the Live badge, such as `1080p 60FPS`. Only drawn with `watching` and the size `md`. */
    quality?: string;
    /** Draws a message in place of the stream: it `ended`, it `failed` to start, you have `hidden` it, or you are connected via `console` and cannot watch. */
    state?: CallTileStreamState;
    /** The number under "Stream failed to start :(". It needs the state `failed`. */
    errorCode?: number;
    /** Called by the button "Close Stream" of the states `ended` and `failed`. */
    onClose?: () => void;
    /** Draws a yellow sign in the corner, for a stream with poor video or audio. */
    reduced?: boolean;
    /** The stream comes from an Xbox. Draws its sign in place of the screen before the name. */
    xbox?: boolean;
    /** You compared the codes of this person. Draws a shield after the name. */
    verified?: boolean;
    /** You watch it, so the Live badge is shown. Otherwise there is a button to watch. */
    watching?: boolean;
    /** You muted the sound of the stream. The button to unmute then stays visible. */
    muted?: boolean;
    /** Called by the sound button, shown only while `watching`. The size `sm` shows it only when `muted`. */
    onToggleMute?: () => void;
    /** Called by the button that watches this stream beside the one already open. It is hidden while `watching`. */
    onAddStream?: () => void;
}
type CallTileStreamState = 'ended' | 'failed' | 'hidden' | 'console';
export declare function CallTileStream({ user, image, quality, state, errorCode, onClose, reduced, xbox, watching, muted, onToggleMute, onAddStream, size, ...props }: CallTileStreamProps): import("react").JSX.Element;
export interface CallTileLiveBadgeProps {
    /** The resolution and frame rate before the word Live, such as `1080p 60FPS`. From 1080p or at 60 FPS it gets the Nitro icon. */
    quality?: string;
    /** More classes for the badge. */
    className?: string;
}
export declare function CallTileLiveBadge({ quality, className }: CallTileLiveBadgeProps): import("react").JSX.Element;
export {};
