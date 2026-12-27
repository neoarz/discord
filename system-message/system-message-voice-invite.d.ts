import type { User } from '../avatar/index.js';
export interface SystemMessageVoiceInviteCardProps {
    /** The server, before the channel in the small line at the top. */
    serverName: string;
    /** The voice channel, after the server in the small line at the top. */
    channelName: string;
    /** The people in voice, starting with the one who invites. Four pictures fit. With more people there are three and a number. */
    users?: readonly User[];
    /** The one who invites is not in voice, so everyone in `users` counts as another person. */
    authorAbsent?: boolean;
    /** You sent the invite, so it says `Sent an invite` in place of `Invited you`. */
    own?: boolean;
    /** You are already in the channel, so the button says Open in place of Join Voice. */
    joined?: boolean;
    /** Shows moving dots in the button. */
    loading?: boolean;
    /** Fades the button. It cannot be clicked. */
    disabled?: boolean;
    /** Called with the person clicked in the overflow list. */
    onUserClick?: (user: User) => void;
    /** Called by the server and channel at the top, and by the big button. */
    onAction?: (action: 'channel' | 'join' | 'open') => void;
}
/** An invite to a voice channel, sent from the call. It is the content of a Message. */
export declare function SystemMessageVoiceInviteCard({ serverName, channelName, users, authorAbsent, own, joined, loading, disabled, onUserClick, onAction }: SystemMessageVoiceInviteCardProps): import("react").JSX.Element;
