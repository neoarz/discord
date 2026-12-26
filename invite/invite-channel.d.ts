import { type InviteServer } from './invite-server.js';
export interface InviteChannelProps extends InviteServer {
    /** The name of the channel. */
    channelName: string;
    /** The kind of channel. It picks the icon and the words of the button, Join Voice or Join Stage. */
    type?: 'voice' | 'stage';
    /** The name of the server the channel is in. */
    serverName: string;
    /** The URL of the picture of the server. Without it, the initials are drawn. */
    serverIcon?: string;
    /** Called by the button. */
    onJoin?: () => void;
    /** Classes for the card. */
    className?: string;
}
export declare function InviteChannel({ channelName, type, serverName, serverIcon, badge, boosts, onJoin, className }: InviteChannelProps): import("react").JSX.Element;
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
    /** Called by the Watch button. */
    onWatch?: () => void;
    /** Classes for the card. */
    className?: string;
}
export declare function InviteStream({ userName, state, own, serverName, serverIcon, channelName, loading, onWatch, className }: InviteStreamProps): import("react").JSX.Element;
export {};
