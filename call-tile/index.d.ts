import { type User } from '../avatar/index.js';
import { type CallTileFrameProps, type CallTileGame } from './call-tile-frame.js';
export { CallTileActivity, type CallTileActivityProps } from './call-tile-activity.js';
export { CallTileLiveBadge, CallTileStream, type CallTileLiveBadgeProps, type CallTileStreamProps } from './call-tile-stream.js';
declare const PLATFORM_ICONS: {
    readonly mobile: "mobile-phone";
    readonly xbox: "xbox-neutral";
    readonly playstation: "playstation-neutral";
    readonly quest: "vr-headset";
};
declare const CONNECTIONS: {
    readonly bad: "User may be having trouble connecting to the call.";
    readonly lost: "Discord is having trouble connecting to the call.";
};
export interface CallTileProps extends CallTileFrameProps {
    /** The person is the main tile of the call. Draws a camera or phone over this copy. */
    selected?: boolean;
    /** The person. The name stands in the corner and the avatar in the middle. */
    user: User;
    /** The URL of a picture of what the camera shows. It takes the place of the avatar, unless `selected`, `blocked`, `ignored` or `unstable` is set. */
    image?: string;
    /** Any CSS color behind the avatar. Without one, it is the main color of the picture, as in Discord. */
    color?: string;
    /** Draws a green ring inside the edge. */
    speaking?: boolean;
    /** Draws a crossed out microphone before the name. */
    muted?: boolean;
    /** Draws crossed out headphones before the name. */
    deafened?: boolean;
    /** Muted by a moderator, or by you. Draws the microphone with a deny sign. */
    serverMuted?: boolean;
    /** Deafened by a moderator. Draws the headphones with a deny sign. */
    serverDeafened?: boolean;
    /** You do not hear their sounds from the soundboard. Draws the soundboard with a deny sign. */
    soundboardMuted?: boolean;
    /** Being called and not here yet. The tile is faded, with a ring that pulses. */
    ringing?: boolean;
    /** They play a sound from the soundboard. The ring is blurple in place of green. */
    playingSound?: boolean;
    /** You blocked them. Hides the camera, fades the avatar and draws a red sign before the name. */
    blocked?: boolean;
    /** You ignore them. Hides the camera, fades the avatar and draws a crossed out eye before the name. */
    ignored?: boolean;
    /** Writes "(Guest)" after the name. */
    guest?: boolean;
    /** The device they joined from, as an icon before the name. `quest` is a VR headset. */
    platform?: keyof typeof PLATFORM_ICONS;
    /** The camera stopped because the connection is unstable. Shows the avatar with a notice in the corner, or only its icon with `icon`. */
    unstable?: boolean | 'icon';
    /** The connection is not good. `bad` draws a yellow sign in the corner for a person who has trouble, and `lost` a signal when it is yours. */
    connection?: keyof typeof CONNECTIONS;
    /** The number of an error. Says "Failed to start camera" in place of the picture, unless `selected` is set. */
    cameraError?: number;
    /** Called by the button "Try again", shown with `cameraError`. */
    onRetryCamera?: () => void;
    /** You compared the codes of this person. Draws a shield after the name. */
    verified?: boolean;
    /** The game they play, as a button beside the name. A tile with the size `sm` shows only its icon. */
    game?: CallTileGame;
    /** Called by the gift button. It is shown while you point at the tile, and only when this is set. */
    onGift?: () => void;
}
export declare function CallTile({ user, image, selected, color, speaking, muted, deafened, serverMuted, serverDeafened, soundboardMuted, ringing, playingSound, blocked, ignored, guest, platform, unstable, connection, cameraError, onRetryCamera, game, onGift, size, className, ...props }: CallTileProps): import("react").JSX.Element;
