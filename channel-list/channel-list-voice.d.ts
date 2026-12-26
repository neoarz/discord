import type { ReactNode } from 'react';
import { type User } from '../avatar/index.js';
export interface ChannelListVoiceUserProps {
    /** The picture and name of the person. */
    user: User;
    /** Draws a green ring around the picture and makes the name bright. */
    speaking?: boolean;
    /** Draws a crossed out microphone. */
    muted?: boolean;
    /** Draws crossed out headphones, and the microphone too. */
    deafened?: boolean;
    /** Muted by a moderator, which turns the microphone red. */
    serverMuted?: boolean;
    /** Deafened by a moderator, which turns the headphones red. */
    serverDeafened?: boolean;
    /** Muted by you, with the sign for that. */
    localMuted?: boolean;
    /** You do not hear their sounds. Draws a soundboard with a deny sign. */
    soundboardMuted?: boolean;
    /** They play a sound from the soundboard. The ring is blurple in place of green. */
    playingSound?: boolean;
    /** Draws a dot left of the picture, for a priority speaker. It is green while they speak. */
    priority?: boolean;
    /** Writes "(Guest)" in green after the name. */
    guest?: boolean;
    /** Draws a warning, for someone who may have trouble connecting. */
    unstable?: boolean;
    /** The device they joined from. `quest` is a VR headset. */
    platform?: keyof typeof PLATFORM_ICONS;
    /** Draws an eye, for someone whose stream you watch. */
    watching?: boolean;
    /** The game they play, as a small picture at the right. It is hidden while `ringing`. */
    game?: {
        /** The name, for the tooltip. */
        name: string;
        /** The URL of a small square picture. */
        iconUrl: string;
    };
    /** The app they use in the channel, as an icon with this name in its tooltip. */
    activity?: string;
    /** Draws a camera, for someone who has it on. */
    video?: boolean;
    /** Draws the Live badge, for someone who shares their screen. */
    live?: boolean;
    /** Its height: 32 or 38 pixels. `lg` also has a larger picture. */
    size?: 'sm' | 'lg';
    /** Keeps the background of the row on. */
    selected?: boolean;
    /** Fades the row, for someone who is still joining. */
    connecting?: boolean;
    /** Makes the picture and name pulse, for someone who is being called. */
    ringing?: boolean;
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
    /** Called by a click on the person. */
    onClick?: () => void;
    /** Called by the red phone, shown while you point at someone who is `ringing`. */
    onStopRinging?: () => void;
    /** Goes right after the name, such as a ServerTag. */
    children?: ReactNode;
}
declare const PLATFORM_ICONS: {
    readonly xbox: "xbox-neutral";
    readonly playstation: "playstation-neutral";
    readonly quest: "vr-headset";
};
export declare function ChannelListVoiceUser({ user, speaking, playingSound, priority, guest, size, selected, connecting, ringing, game, hovered, onClick, onStopRinging, children, ...signs }: ChannelListVoiceUserProps): import("react").JSX.Element;
export interface ChannelListAudienceProps {
    /** How many people listen to the stage. */
    count: number;
}
export declare function ChannelListAudience({ count }: ChannelListAudienceProps): import("react").JSX.Element;
export interface ChannelListUserLimitProps {
    /** The people in the channel, with a zero before a single digit. */
    count: number;
    /** How many people fit, on the darker half of the box. */
    limit: number;
    /** Draws a camera before the numbers, when the limit comes from video. */
    video?: boolean;
}
export declare function ChannelListUserLimit({ count, limit, video }: ChannelListUserLimitProps): import("react").JSX.Element;
export {};
