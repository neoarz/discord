import { type ComponentProps, type ReactNode } from 'react';
import type { User } from '../avatar/index.js';
import { type IconName } from '../icon/index.js';
import type { UserProfileType } from './user-profile-header.js';
declare const SECTION_TITLES: {
    readonly default: "font-semibold text-dc-text";
    readonly strong: "font-semibold text-dc-text-strong";
    readonly subtle: "font-medium text-dc-text-subtle";
};
export interface UserProfileSectionProps {
    /** The small heading. */
    title: string;
    /** The color of the heading. Discord uses `strong` in the sidebar and `subtle` in the full profile. */
    variant?: keyof typeof SECTION_TITLES;
    /** A small icon after the heading. */
    icon?: IconName;
    /** What stands under the heading. */
    children: ReactNode;
    /** Classes for the outer box. */
    className?: string;
}
export declare function UserProfileSection({ title, variant, icon, children, className }: UserProfileSectionProps): import("react").JSX.Element;
export declare function UserProfileCard({ className, ...props }: ComponentProps<'div'>): import("react").JSX.Element;
export interface UserProfileRequestApplication {
    /** The name of the app where the request started. */
    readonly name: string;
    /** The URL of its icon. */
    readonly icon: string;
}
export interface UserProfileFriendRequestProps {
    /** The form of the profile around it. In `modal` the Accept button is gray. */
    type?: UserProfileType;
    /** Where the request came from. */
    application?: UserProfileRequestApplication;
    /** The request is for a Game Friend. Needs `application`. */
    game?: boolean;
    /** Who sent the request. */
    name: string;
    /** The message with the request. It is hidden until you click View Request. */
    note?: string;
    /** Called by the Accept button. */
    onAccept?: () => void;
    /** Called by the Ignore button. */
    onIgnore?: () => void;
    /** Classes for the box. */
    className?: string;
}
export declare function UserProfileFriendRequest({ type, name, note, application, game, onAccept, onIgnore, className }: UserProfileFriendRequestProps): import("react").JSX.Element;
export interface UserProfileProvisionalProps {
    /** The URL of the icon before the game name. */
    gameIcon?: string;
    /** The game they come from, written as "This Minecraft user". */
    game?: string;
    /** Called by the link Learn more. */
    onLearnMore?: () => void;
    /** Classes for the box. */
    className?: string;
}
export declare function UserProfileProvisional({ game, gameIcon, onLearnMore, className }: UserProfileProvisionalProps): import("react").JSX.Element;
export interface UserProfileAboutProps {
    /** The text, in Discord Markdown. */
    children: string;
    /** Cuts the text after three lines. A longer one gets the button View Full Bio. */
    clamped?: boolean;
    /** Called by the button View Full Bio. Needs `clamped`. */
    onExpand?: () => void;
    /** Classes for the outer box. */
    className?: string;
}
export declare function UserProfileAbout({ children, clamped, onExpand, className }: UserProfileAboutProps): import("react").JSX.Element;
declare const ACTIVITY_SIZES: {
    readonly sm: {
        readonly card: "";
        readonly label: "";
        readonly body: "gap-2";
        readonly image: "size-[60px]";
        readonly smallImage: "size-6";
        readonly icon: 60;
        readonly actions: "*:data-discord-text-button:min-w-[calc(50%-8px)] *:data-discord-text-button:flex-auto";
    };
    readonly md: {
        readonly card: "";
        readonly label: "text-[14px]/[18px]";
        readonly body: "gap-2";
        readonly image: "size-[60px]";
        readonly smallImage: "size-6";
        readonly icon: 60;
        readonly actions: "*:data-discord-text-button:min-w-[calc(50%-8px)] *:data-discord-text-button:flex-auto";
    };
    readonly lg: {
        readonly card: "rounded-[12px] p-3";
        readonly label: "";
        readonly body: "gap-3";
        readonly image: "size-[100px]";
        readonly smallImage: "size-8";
        readonly icon: 100;
        readonly actions: "";
    };
};
export type UserProfileActivityAction = 'open' | 'picture' | 'title' | 'more' | 'watch' | 'channel' | 'server';
interface ActivityCardProps {
    /** The size of the card: `sm` for the popout, `md` for the sidebar, `lg` for the full profile. */
    size?: keyof typeof ACTIVITY_SIZES;
    /** Draws the edge of another card below, for someone with more activities. */
    stacked?: boolean;
    /** Called with what was clicked: `open` for the card, `picture`, `title` for the text of a game, `more` for the three dots, `watch` for the preview of a stream, or `channel` and `server`. At `lg` the card itself cannot be clicked. */
    onAction?: (action: UserProfileActivityAction) => void;
    /** The [buttons](/components/button) at the bottom, at size `sm`. */
    children?: ReactNode;
    /** Classes for the outer box. */
    className?: string;
}
export interface UserProfileActivityProps extends ActivityCardProps {
    /** The small line at the top, such as "Playing" or "Listening to Spotify". */
    label: string;
    /** A small logo after the label, such as `spotify-neutral`. With `crunchyroll-neutral` the picture is upright, like a poster. */
    platformIcon?: IconName;
    /** The name of the game or song, in bold. */
    title: string;
    /** The lines under the title. Each needs a different text. */
    details?: readonly string[];
    /** Artists on a song, in the order they appear below the track. */
    artists?: readonly string[];
    /** Called when the track title is clicked. */
    onTrack?: () => void;
    /** Called with the artist that was clicked. */
    onArtist?: (artist: string) => void;
    /** The URL of the picture at the left. Without one, or if it does not load, there is an icon for an unknown game. */
    image?: string;
    /** The URL of a small round picture on the corner of `image`. */
    smallImage?: string;
    /** The time since the start, in green, such as "1:23:45". */
    elapsed?: string;
    /** The green icon before `elapsed`. */
    timeIcon?: IconName;
    /** Adds the words New Player with an icon. */
    newPlayer?: boolean;
    /** How many days in a row they played, written as "3x Streak". */
    streak?: number;
    /** More facts in the same row, such as the icon `fire` with "Trending". */
    tags?: readonly {
        /** The icon before the text. */
        readonly icon: IconName;
        /** The text. Each tag needs a different one. */
        readonly label: string;
    }[];
    /** The group they play in, such as "Survival (2 of 4)". */
    party?: string;
    /** A bar that shows how far a song is, between two times. */
    progress?: {
        /** The time at the left of the bar, such as "01:05". */
        readonly elapsed: string;
        /** The length of the song at the right of the bar, such as "03:20". */
        readonly duration: string;
        /** How much of the bar is filled, from 0 to 100. */
        readonly percent: number;
    };
}
export declare function UserProfileActivity({ label, platformIcon, title, details, artists, onTrack, onArtist, image, smallImage, elapsed, timeIcon, newPlayer, streak, tags, party, progress, size, ...props }: UserProfileActivityProps): import("react").JSX.Element;
interface VoiceChannelProps extends Pick<ActivityCardProps, 'onAction'> {
    /** The size of the card: `sm` for the popout, `md` for the sidebar, `lg` for the full profile. */
    size?: ActivityCardProps['size'];
    /** The small line at the top. "In a call" and "In a stage" also change the icon and leave out the status. */
    label?: string;
    /** The name of the voice channel or call. */
    channel: string;
    /** The server, written as "in Game Night". Leave it out for a call between friends. */
    serverName?: string;
    /** Adds a lock to the channel icon. */
    private?: boolean;
    /** Adds a warning sign to the channel icon. */
    ageRestricted?: boolean;
}
export interface UserProfileVoiceActivityProps extends ActivityCardProps, VoiceChannelProps {
    /** For your own card: adds an icon whose tooltip says who can see it. */
    own?: boolean;
    /** The channel status, with emoji and other small Markdown. */
    status?: string;
    /** Called when the status is clicked. It adds a pencil, and an invitation to set a status when there is none. */
    onEditStatus?: () => void;
    /** The people in the channel. Four circles are drawn; with more people, one of them is a number. */
    users: readonly User[];
}
export declare function UserProfileVoiceActivity({ label, channel, serverName, private: isPrivate, ageRestricted, users, own, status, onEditStatus, size, ...props }: UserProfileVoiceActivityProps): import("react").JSX.Element;
export interface UserProfileStreamActivityProps extends ActivityCardProps {
    /** The game that they stream, written as "Streaming Minecraft". */
    game?: string;
    /** The URL of a picture of the stream. Leave it out for a stream that just started. */
    preview?: string;
    /** The voice channel they stream in. */
    channel: string;
    /** The server of the channel. At `sm` and `md` it is only the tooltip of the server icon. */
    serverName: string;
    /** The URL of the server icon, drawn at `sm` and `md`. Without one its initials are drawn. */
    serverIcon?: string;
    /** The people in the channel. Up to three circles are drawn; with more people, the last is a number. */
    users: readonly User[];
    /** Draws a spinner while the preview loads. */
    loading?: boolean;
    /** Why you cannot watch the stream, such as "No permission". It is written over the preview, which then cannot be clicked. */
    disabledReason?: string;
}
export declare function UserProfileStreamActivity({ game, preview, channel, serverName, serverIcon, users, loading, disabledReason, size, ...props }: UserProfileStreamActivityProps): import("react").JSX.Element;
export interface UserProfileCommandDetails {
    /** The name without the slash, which is added. */
    readonly name: string;
    /** What the command does. The button of the command shows it in a tooltip. */
    readonly description?: string;
}
export interface UserProfileCommandsProps {
    /** The commands. Each becomes a button. */
    commands: readonly UserProfileCommandDetails[];
    /** Called with the name of the command you click. */
    onSelect?: (command: string) => void;
    /** Classes for the outer box. */
    className?: string;
}
export declare function UserProfileCommands({ commands, onSelect, className }: UserProfileCommandsProps): import("react").JSX.Element;
export interface UserProfileMemberSinceProps {
    /** When they joined Discord, as you want it written, such as "Mar 3, 2021". */
    date: string;
    /** When they joined the server. Adds a second date with the server icon. */
    serverDate?: string;
    /** The tooltip of the server icon. Only used with `serverDate`. */
    serverName?: string;
    /** The URL of the icon before `serverDate`. Without one the initials of the server are drawn. */
    serverIcon?: string;
    /** Classes for the row. */
    className?: string;
}
export declare function UserProfileMemberSince({ date, serverDate, serverName, serverIcon, className }: UserProfileMemberSinceProps): import("react").JSX.Element;
export interface UserProfileConnectionDetail {
    /** The text, such as "214 Games". */
    readonly label: string;
    /** The URL of a small picture before the text. */
    readonly image?: string;
    /** Draws the text in a pill, such as "Verified". The pill is green for PayPal. */
    readonly tag?: boolean;
}
export interface UserProfileConnection {
    /** The name of their account there. */
    readonly name: string;
    /** The service, such as "Steam". It is the tooltip of the logo. */
    readonly platform: string;
    /** Makes the name a link to their page. Some services, such as PlayStation, have none. */
    readonly href?: string;
    /** The URL of the logo. Discord's own are in `discord/assets/connections`, such as `discord/assets/connections/steam`. */
    readonly image: string;
    /** Rounds the logo, for a connected app. */
    readonly round?: boolean;
    /** When they opened that account, such as "Mar 3, 2021", written after "Member since". */
    readonly memberSince?: string;
    /** Small facts in a row at the bottom, such as "214 Games". Each needs a different text. */
    readonly details?: readonly (string | UserProfileConnectionDetail)[];
}
export interface UserProfileConnectionsProps {
    /** The accounts, below each other. */
    connections: readonly UserProfileConnection[];
    /** Adds the button Add Connection, as on your own profile. */
    onAdd?: () => void;
    /** Classes for the outer box. */
    className?: string;
}
export declare function UserProfileConnections({ connections, onAdd, className }: UserProfileConnectionsProps): import("react").JSX.Element;
export declare function UserProfileNote({ autoFocus, className, ...props }: ComponentProps<'textarea'>): import("react").JSX.Element;
export interface UserProfileCommandProps extends ComponentProps<'button'> {
    /** The name without the slash, which is added. */
    name: string;
    /** What the command does. */
    description: string;
}
export declare function UserProfileCommand({ name, description, className, ...props }: UserProfileCommandProps): import("react").JSX.Element;
export interface UserProfilePermissionProps {
    /** The icon in the circle, such as `chat` for messages and `group` for members. */
    icon: IconName;
    /** What the app can reach. */
    title: string;
    /** What it can do with it. */
    children: ReactNode;
    /** Classes for the row. */
    className?: string;
}
export declare function UserProfilePermission({ icon, title, children, className }: UserProfilePermissionProps): import("react").JSX.Element;
export interface UserProfileHiddenProps {
    /** The person you blocked or ignored. */
    user: User;
    /** Changes the icon and the words. `ignored` also offers not to ask again. */
    reason: 'blocked' | 'ignored';
    /** Called by the button Yes, show profile, and by Don't show this again. */
    onShow?: () => void;
    /** Called by the button Don't show this again, before `onShow`. Needs `reason` to be `ignored`. */
    onDontShowAgain?: () => void;
    /** Classes for the outer box. */
    className?: string;
}
export declare function UserProfileHidden({ user, reason, onShow, onDontShowAgain, className }: UserProfileHiddenProps): import("react").JSX.Element;
export interface UserProfileHiddenNoticeProps {
    /** Why their profile was hidden. `ignored` also offers to stop ignoring them. */
    reason: UserProfileHiddenProps['reason'];
    /** Called by the link Unignore. */
    onUnignore?: () => void;
    /** Classes for the box. */
    className?: string;
}
export declare function UserProfileHiddenNotice({ reason, onUnignore, className }: UserProfileHiddenNoticeProps): import("react").JSX.Element;
export interface UserProfileGameCollectionProps {
    /** The games. Four are drawn, and the last one shows how many more there are. */
    games: readonly {
        /** The name of the game, read by screen readers. */
        readonly name: string;
        /** The URL of the cover. */
        readonly image: string;
    }[];
    /** The size of the title: `sm` is 12 pixels, `md` is 14 pixels for the sidebar. */
    size?: 'sm' | 'md';
    /** Called when the card is clicked. */
    onClick?: () => void;
    /** Classes for the box. */
    className?: string;
}
export declare function UserProfileGameCollection({ games, size, onClick, className }: UserProfileGameCollectionProps): import("react").JSX.Element;
export interface UserProfileWishlistProps {
    /** The things they would like. Three are drawn, and more add the button View All. */
    items: readonly {
        /** The name of the item, read by screen readers. */
        readonly name: string;
        /** The URL of the picture. */
        readonly image: string;
    }[];
    /** Called with the name of the item you click. */
    onSelect?: (name: string) => void;
    /** Called with the name of an item by its Gift button. */
    onGift?: (name: string) => void;
    /** Called by the button View All. */
    onViewAll?: () => void;
    /** Classes for the box. */
    className?: string;
}
export declare function UserProfileWishlist({ items, onSelect, onGift, onViewAll, className }: UserProfileWishlistProps): import("react").JSX.Element | null;
export interface UserProfileMessageFieldProps extends ComponentProps<'input'> {
    /** Called with trimmed text on Enter. An uncontrolled field clears after a successful send. */
    onSend?: (message: string) => void;
    /** Called by the button with the face. */
    onEmoji?: () => void;
}
export declare function UserProfileMessageField({ className, onSend, onEmoji, onKeyDown, ...props }: UserProfileMessageFieldProps): import("react").JSX.Element;
export {};
