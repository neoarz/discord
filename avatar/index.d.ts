import { type ComponentProps } from 'react';
import type { DisplayNameStyle } from '../display-name/index.js';
export { useAvatarColor } from './avatar-color.js';
declare const STATUS_CLASS: {
    readonly online: "bg-dc-avatar-status-online";
    readonly idle: "bg-dc-avatar-status-idle";
    readonly dnd: "bg-dc-avatar-status-dnd";
    readonly offline: "bg-dc-avatar-status-offline";
    readonly streaming: "bg-dc-platform-twitch";
};
export type Status = keyof typeof STATUS_CLASS;
export interface User {
    /** The name that is shown for the person. */
    readonly name: string;
    /** The URL of their picture. */
    readonly avatar: string;
    /** Any CSS color for the name, usually the color of their highest role. Two or three colors make a gradient. */
    readonly color?: string | readonly string[];
    /** The Nitro style of the name: a font, and an effect with its colors. An effect replaces `color`. */
    readonly nameStyle?: DisplayNameStyle;
    /** Marks an app: `true` draws an app tag after the name, `verified` one with a check. */
    readonly app?: boolean | 'verified';
    /** The URL of the decoration that lies over their picture. */
    readonly decoration?: string;
    /** The moving version of the decoration, shown while you point at the row or message. */
    readonly movingDecoration?: string;
}
export declare const AVATAR_STATUS_LABELS: {
    readonly online: "Online";
    readonly idle: "Idle";
    readonly dnd: "Do Not Disturb";
    readonly offline: "Offline";
    readonly streaming: "Streaming";
};
export interface AvatarProps extends Omit<ComponentProps<'span'>, 'children'> {
    /** The URL of the picture. It is cut to a circle. */
    src: string;
    /** The width and height in pixels. The status dot grows with it. */
    size?: number;
    /** Draws a dot in the bottom right corner, in the color of the status. Without it there is no dot. */
    status?: Status;
    /** Draws a phone in place of the dot. Only works with the status `online`, and not while `typing` is set. */
    mobile?: boolean;
    /** Draws a VR headset in place of the dot. Only works with the status `online`, and not while `typing` is set. It wins over `mobile`. */
    vr?: boolean;
    /** Draws a wider pill with three moving white dots in place of the dot, in the color of the status. Needs a `status`. */
    typing?: boolean;
    /** Draws a ring: green for someone who talks in a voice channel, blurple with `soundboard` for someone who plays a sound. */
    speaking?: boolean | 'soundboard';
    /** The URL of a picture that lies over the avatar and is a fifth larger. The status dot stays visible. */
    decoration?: string;
    /** The moving version of `decoration`. Pass it while the picture should move. With reduced motion the still picture stays. */
    movingDecoration?: string;
    /** Shows the name of the status in a tooltip when you point at the dot. */
    showStatusTooltip?: boolean;
}
export declare function useAnimatedImage(still?: string, moving?: string): string | undefined;
export declare function Avatar({ src, size, status, mobile, vr, typing, speaking, decoration, movingDecoration, showStatusTooltip, className, style, onClick, onKeyDown, 'aria-label': label, ...props }: AvatarProps): import("react").JSX.Element;
export interface AvatarStatusProps extends Omit<ComponentProps<'span'>, 'children'>, Pick<AvatarProps, 'mobile' | 'vr' | 'typing'> {
    /** The color and shape of the dot. */
    status: Status;
    /** The width of the dot in pixels. A phone is as wide but taller, a headset is 1.5 times as wide, and the typing dots are 2.5 times as wide. */
    size?: number;
}
export declare function AvatarStatus({ status, mobile, vr, typing, size, className, style, ...props }: AvatarStatusProps): import("react").JSX.Element;
