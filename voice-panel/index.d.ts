import { type ComponentProps } from 'react';
import { type User } from '../avatar/index.js';
import { type IconName } from '../icon/index.js';
declare const STATUSES: {
    readonly connected: {
        readonly label: "Voice Connected";
        readonly className: "text-dc-text-feedback-positive";
    };
    readonly 'video-connected': {
        readonly label: "Video Connected";
        readonly className: "text-dc-text-feedback-positive";
    };
    readonly connecting: {
        readonly label: "RTC Connecting";
        readonly className: "text-dc-text-feedback-warning";
    };
    readonly starting: {
        readonly label: "Connecting";
        readonly className: "text-dc-text-feedback-warning";
    };
    readonly authenticating: {
        readonly label: "Authenticating";
        readonly className: "text-dc-text-feedback-warning";
    };
    readonly waiting: {
        readonly label: "Waiting for Voice Server";
        readonly className: "text-dc-text-feedback-warning";
    };
    readonly 'checking-route': {
        readonly label: "Checking Route";
        readonly className: "text-dc-text-feedback-warning";
    };
    readonly 'dtls-connecting': {
        readonly label: "DTLS Connecting";
        readonly className: "text-dc-text-feedback-warning";
    };
    readonly 'rtc-disconnected': {
        readonly label: "RTC Disconnected";
        readonly className: "text-dc-text-feedback-critical";
    };
    readonly 'no-route': {
        readonly label: "No Route";
        readonly className: "text-dc-text-feedback-critical";
    };
    readonly disconnected: {
        readonly label: "Disconnected";
        readonly className: "text-dc-text-feedback-critical";
    };
};
declare const QUALITIES: {
    readonly unknown: {
        readonly icon: "connection-unknown";
        readonly className: "bg-dc-background-mod-muted text-dc-interactive-icon";
    };
    readonly fine: {
        readonly icon: "connection-fine";
        readonly className: "bg-dc-background-feedback-mod-positive";
    };
    readonly average: {
        readonly icon: "connection-average";
        readonly className: "bg-dc-background-feedback-mod-warning";
    };
    readonly bad: {
        readonly icon: "connection-bad";
        readonly className: "bg-dc-background-feedback-mod-critical";
    };
};
export type VoicePanelStatus = keyof typeof STATUSES;
export type VoicePanelQuality = keyof typeof QUALITIES;
declare const VOICE_SIGNS: {
    readonly 'server-deafened': {
        readonly icon: "headphones-deny";
        readonly label: "Server Deafened";
    };
    readonly deafened: {
        readonly icon: "headphones-slash";
        readonly label: "Deafened";
    };
    readonly 'server-muted': {
        readonly icon: "microphone-deny";
        readonly label: "Server Muted";
    };
    readonly 'local-muted': {
        readonly icon: "microphone-deny";
        readonly label: "Muted for me";
    };
    readonly muted: {
        readonly icon: "microphone-slash";
        readonly label: "Muted";
    };
};
export interface VoicePanelUser extends User {
    /** The microphone or headphones drawn over the picture. */
    readonly voiceStatus?: keyof typeof VOICE_SIGNS;
    /** Draws the green ring around the picture. */
    readonly speaking?: boolean;
}
export interface VoicePanelProps extends ComponentProps<'section'> {
    /** The voice channel under the status, or the person or group of a call in direct messages. */
    channelName: string;
    /** The server, written after the channel. Leave it out for a call in direct messages. */
    serverName?: string;
    /** How far the connection is. It sets the text and its color. */
    status?: VoicePanelStatus;
    /** The strength of the signal, drawn only while `status` is `connected` or `video-connected`. */
    quality?: VoicePanelQuality;
    /** Milliseconds to the voice server, in the tooltip of the signal. Not shown when `quality` is `unknown`. */
    ping?: number;
    /** Shows the Krisp button, on or off. Leave it out to hide the button. `stopped` is for when Krisp needed too much of the computer: the button is off, with a tooltip that says so and stays open. */
    noiseSuppression?: boolean | 'stopped';
    /** You are on a stage. The last button then says "Disconnect Quietly". */
    stage?: boolean;
    /** Shows the music button, on or off. It needs `stage`. */
    musicMuted?: boolean;
    /** Called by the music button. */
    onToggleMusic?: () => void;
    /** The name of another device that is in the call. The panel then shows only the channel and a button to move the call here. */
    deviceName?: string;
    /** The picture of the server or person. Only drawn with `deviceName`. */
    image?: string;
    /** Called by the green button that moves the call to this device. It needs `deviceName`. */
    onTransfer?: () => void;
    /** The other people in the voice channel or the speakers on a stage. Leave yourself out. */
    users?: readonly VoicePanelUser[];
    /** Called with the person whose picture you click. */
    onUserClick?: (user: VoicePanelUser) => void;
    /** Shows a dismissible View as Role warning. Use `hidden` if the role cannot see this channel. */
    roleWarning?: 'hidden' | 'restrictions';
    /** Called by the signal and by the status text. */
    onDetails?: () => void;
    /** Called by the name of the channel. Discord opens it. */
    onChannel?: () => void;
    /** Called by the Krisp button. */
    onNoiseSuppression?: () => void;
    /** Called by the button with the phone. */
    onDisconnect?: () => void;
}
/** Goes into `above` of a UserPanel. Children are VoicePanelActions. */
export declare function VoicePanel({ channelName, serverName, status, quality, ping, noiseSuppression, stage, musicMuted, onToggleMusic, deviceName, image, onTransfer, users, onUserClick, roleWarning, onDetails, onChannel, onNoiseSuppression, onDisconnect, className, children, ...props }: VoicePanelProps): import("react").JSX.Element;
export declare function VoicePanelActions({ className, ...props }: ComponentProps<'div'>): import("react").JSX.Element;
export interface VoicePanelActionProps extends Omit<ComponentProps<'button'>, 'children'> {
    /** The picture on the button. */
    icon: IconName;
    /** The tooltip and accessible name. Say what a click does, such as "Turn On Camera". */
    label: string;
    /** Turns the button green, while your camera or screen is on. */
    selected?: boolean;
    /** What the button opens is open, such as the soundboard. Draws a lighter background. */
    open?: boolean;
    /** Draws a blurple dot on the icon, for something new. */
    unread?: boolean;
    /** A short text beside the icon, when a call has only two buttons. */
    text?: string;
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
}
export declare function VoicePanelAction({ icon, label, selected, open, unread, text, hovered, className, ...props }: VoicePanelActionProps): import("react").JSX.Element;
export {};
