import { type ReactNode } from 'react';
import { type Status, type User } from '../avatar/index.js';
export interface ActivityCardProps {
    /** Whose picture is at the left, with its decoration. A `movingDecoration` moves while you point at it. Their name is the first line in the font of their `nameStyle`, unless you set `title`. */
    user: User;
    /** The dot on the picture. */
    status?: Status;
    /** Takes the place of the name when more than one person takes part, such as "neo and sam". */
    title?: string;
    /** The line under the name, such as "Minecraft – 2h", with the dash that Discord writes. */
    subtext?: string;
    /** The URL of a small picture of the game at the right. */
    image?: string;
    /** Draws a controller in place of `image`, for someone who plays more than one game. */
    multiple?: boolean;
    /** Draws it as while the menu of the card is open. */
    open?: boolean;
    /** Called by a click on the card, which opens a menu in Discord. A click on a button in it does not count. */
    onClick?: () => void;
    /** Called by a click on the line under the name or on the picture of the game. */
    onGame?: () => void;
    /** Called when the picture of the person is clicked. Without it, that is a click on the card. */
    onAvatarClick?: () => void;
    /** The sections under the header: Activity Card Voice, Game and Stream. */
    children?: ReactNode;
    /** Classes for the card. */
    className?: string;
}
export declare function ActivityCard({ user, status, title, subtext, image, multiple, open, onClick, onGame, onAvatarClick, children, className }: ActivityCardProps): import("react").JSX.Element;
type PartyMember = User | 'unknown' | 'empty';
export interface ActivityCardVoiceProps {
    /** The first line. Its initials are the picture when there is no `serverIcon`. They are white in every theme, so in the light one you cannot see them, as in Discord. */
    serverName: string;
    /** The URL of the round server picture at the left. */
    serverIcon?: string;
    /** The voice channel, below the server name. */
    channelName: string;
    /** The people in the channel, as round pictures at the right. Up to three are drawn; from four on, the first two and a number. */
    users: readonly PartyMember[];
    /** Open a known participant's profile. */
    onMember?: (user: User) => void;
    /** Called with `server` by a click on the picture, and with `channel` by a click on the text, which joins the channel. */
    onSelect?: (target: 'server' | 'channel') => void;
    /** Classes for the outer box. */
    className?: string;
}
export declare function ActivityCardVoice({ serverName, serverIcon, channelName, users, onMember, onSelect, className }: ActivityCardVoiceProps): import("react").JSX.Element;
export interface ActivityCardGameProps {
    /** The first line, in bold. */
    title: string;
    /** The line below the title, such as the size of the party. */
    subtext?: string;
    /** The last line, such as "for 2 hours". */
    time?: string;
    /** The URL of the picture at the left. Leave it out to get Discord's picture for an unknown game. */
    image?: string;
    /** The URL of a small round picture on the corner of `image`. */
    smallImage?: string;
    /** The people who play together, as round pictures at the right. Not drawn when there is an `actionLabel`. */
    users?: readonly PartyMember[];
    /** Open a known participant's profile. */
    onMember?: (user: User) => void;
    /** Open the game from the picture or its name. */
    onGame?: () => void;
    /** For a song on Spotify: the picture has square corners, and Spotify's logo on its corner when more than one person listens. */
    spotify?: boolean;
    /** Adds a button at the right with these words, such as "Join" or "Ask to Join". */
    actionLabel?: string;
    /** Called by the button that `actionLabel` adds. */
    onAction?: () => void;
    /** Classes for the outer box. */
    className?: string;
}
export declare function ActivityCardGame({ title, subtext, time, image, smallImage, users, onMember, onGame, spotify, actionLabel, onAction, className }: ActivityCardGameProps): import("react").JSX.Element;
export interface ActivityCardStreamProps {
    /** Who streams. Their picture and name are the first line. */
    user: User;
    /** The line below the name: the game or window they share. */
    subtext: string;
    /** The URL of a preview of the stream. Leave it out for a stream that just started. */
    image?: string;
    /** Draws a spinner while the preview loads. */
    loading?: boolean;
    /** The words over the preview while you point at it. Discord also writes "Watching Stream" and "Channel is full". */
    actionLabel?: string;
    /** You cannot watch the stream, so the preview cannot be clicked. Say why in `actionLabel`, such as "No permission". */
    disabled?: boolean;
    /** Called when the preview is clicked. */
    onWatch?: () => void;
    /** Classes for the outer box. */
    className?: string;
}
export declare function ActivityCardStream({ user, subtext, image, loading, actionLabel, disabled, onWatch, className }: ActivityCardStreamProps): import("react").JSX.Element;
export interface ActivityCardTwitchProps {
    /** The first line, usually Twitch. */
    title: string;
    /** The line below it: what they stream. */
    subtext?: string;
    /** The URL of a preview of the stream. */
    image?: string;
    /** Where a click on the preview leads. */
    href?: string;
    /** Who streams, as a small picture at the right. Only needed when more than one person takes part. */
    user?: User;
    /** Classes for the outer box. */
    className?: string;
}
export declare function ActivityCardTwitch({ title, subtext, image, href, user, className }: ActivityCardTwitchProps): import("react").JSX.Element;
export interface ActivityCardEmbeddedProps {
    /** The name of the activity. */
    title: string;
    /** The URL of its icon. */
    icon?: string;
    /** The time at the right, such as "05:12 elapsed". */
    time?: string;
    /** The URL of a wide picture of the activity, drawn behind the people. */
    image?: string;
    /** The people in it. Four pictures are drawn at most. */
    users: readonly User[];
    /** Called by the button Join. */
    onJoin?: () => void;
    /** Classes for the outer box. */
    className?: string;
}
export declare function ActivityCardEmbedded({ title, icon, time, image, users, onJoin, className }: ActivityCardEmbeddedProps): import("react").JSX.Element;
export {};
