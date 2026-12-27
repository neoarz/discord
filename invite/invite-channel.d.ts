import type { User } from '../avatar/index.js';
import { type InviteServer } from './invite-server.js';
export interface InviteVoiceDetails {
    /** The people currently in voice, starting with whoever sent the invite if present. */
    readonly participants: readonly User[];
    /** The sender is one of the people in voice. */
    readonly authorInVoice?: boolean;
    /** You sent the invite. */
    readonly own?: boolean;
    /** You are already in this channel. The button says Open. */
    readonly connected?: boolean;
    /** Shows moving dots while joining. */
    readonly loading?: boolean;
    /** Turns off the main action. */
    readonly disabled?: boolean;
    /** Opens the channel from the breadcrumb without joining voice. */
    readonly onOpenChannel?: () => void;
    /** Called with the person clicked in the list that opens from the number. */
    readonly onUserClick?: (user: User) => void;
}
export interface InviteChannelProps extends InviteServer {
    /** The name of the channel. */
    channelName: string;
    /** The kind of channel. It picks the icon and the words of the button, Join Voice or Join Stage. */
    type?: 'voice' | 'stage';
    /** Shows the invitation heading above the compact channel card. */
    invite?: boolean;
    /** You sent the invite. */
    own?: boolean;
    /** The server picture above the invitation heading. */
    splash?: string;
    /** Shows moving dots while joining. */
    loading?: boolean;
    /** The name of the server the channel is in. */
    serverName: string;
    /** The URL of the picture of the server. Without it, the initials are drawn. */
    serverIcon?: string;
    /** Called by the button or the title of the compact link. */
    onJoin?: () => void;
    /** Details for a resolved voice invite in a visible channel. Leave out for the compact link. */
    voice?: InviteVoiceDetails;
    /** Classes for the card. */
    className?: string;
}
export declare function InviteChannel({ channelName, type, invite, own, splash, loading, serverName, serverIcon, badge, boosts, voice, onJoin, className }: InviteChannelProps): import("react").JSX.Element;
declare const STREAM_BUTTONS: {
    readonly live: "Watch";
    readonly watching: "Watching";
    readonly ended: "Ended";
};
export interface InviteStreamProps {
    /** The name of the person who streams. */
    userName: string;
    /** `watching` is while you watch it already, and `ended` is for a stream that is over. Both turn the button off. */
    state?: keyof typeof STREAM_BUTTONS;
    /** It is your own stream, so it says `You are live!` */
    own?: boolean;
    /** The name of the server the stream is in. */
    serverName: string;
    /** The URL of the picture of the server. Without it, the initials are drawn. */
    serverIcon?: string;
    /** The voice channel of the stream. Discord writes it in place of the server when you look at that server. */
    channelName?: string;
    /** Shows moving dots in the button. */
    loading?: boolean;
    /** You belong to the server. Its picture and the title then open an active stream. */
    joined?: boolean;
    /** Called by Watch or the main voice action. */
    onWatch?: () => void;
    /** Details for a resolved voice invite in a visible channel. Leave out for the compact link. */
    voice?: InviteVoiceDetails;
    /** Classes for the card. */
    className?: string;
}
export declare function InviteStream({ userName, state, own, serverName, serverIcon, channelName, joined, loading, voice, onWatch, className }: InviteStreamProps): import("react").JSX.Element;
export {};
