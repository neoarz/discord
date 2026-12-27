import { type ComponentProps, type ReactNode } from 'react';
import type { User } from '../avatar/index.js';
import { type IconName } from '../icon/index.js';
export declare function ServerList({ className, children, onKeyDown, ...props }: ComponentProps<'nav'>): import("react").JSX.Element;
declare const MEDIA_ICONS: {
    readonly voice: "voice-normal";
    readonly video: "video";
    readonly screen: "screen";
    readonly stage: "stage";
    readonly event: "calendar";
    readonly activity: "apps";
};
export type ServerListMedia = keyof typeof MEDIA_ICONS;
interface BadgesProps {
    /** The red number in the corner. It does not draw the pill of `unread`. */
    mentionCount?: number;
    /** A small sign in the top corner that says what is going on in the voice channels. */
    media?: ServerListMedia;
    /** Turns the sign of `media` green, for the voice channel you are in. */
    connected?: boolean;
    /** Draws `mentionCount` in gray, for mentions that do not matter much. */
    quiet?: boolean;
}
declare const JOIN_REQUESTS: {
    readonly pending: {
        readonly icon: "clock";
        readonly className: "bg-dc-icon-overlay-dark";
        readonly label: "Membership In Review";
    };
    readonly rejected: {
        readonly icon: "x-small";
        readonly className: "bg-dc-red-400";
        readonly label: "Membership Rejected";
    };
    readonly approved: {
        readonly icon: "checkmark-large";
        readonly className: "bg-dc-green-360";
        readonly label: "Membership Approved";
    };
    readonly incomplete: {
        readonly icon: "pencil";
        readonly className: "bg-dc-icon-overlay-dark";
        readonly label: "Membership Incomplete";
    };
};
declare const ACTIVITIES: readonly ["voice", "screen", "activity"];
export interface ServerListItemProps extends BadgesProps {
    /** The tooltip, and the initials when there is no `src`. */
    name: string;
    /** The URL of the server icon, or of the picture of a person. */
    src?: string;
    /** Draws a circle, for a direct message. */
    round?: boolean;
    /** Goes before the name in the tooltip, such as a ServerBadge. */
    badge?: ReactNode;
    /** Stage speakers and audience size, shown above the other activities. */
    stage?: {
        /** People with the mic. */
        speakers: readonly User[];
        /** People listening to the Stage. */
        listeners: number;
    };
    /** People in voice, sharing their screen or playing, as rows of pictures in the tooltip. */
    activities?: Partial<Record<(typeof ACTIVITIES)[number], readonly User[]>>;
    /** Marks a server that is down, in the top corner. It goes before `media`. */
    unavailable?: boolean;
    /** Where your request to join the server stands: a sign in the lower corner, and a line in the tooltip. A `mentionCount` hides the sign. */
    joinRequest?: keyof typeof JOIN_REQUESTS;
    /** Draws a pause sign in the lower corner and says it in the tooltip. A `mentionCount` hides the sign. */
    invitesPaused?: boolean;
    /** A small gray line at the end of the tooltip, such as "Muted". */
    note?: string;
    /** Draws the tall pill at the edge, for the open server. Initials get a blue background. */
    selected?: boolean;
    /** Draws the short pill at the edge. */
    unread?: boolean;
    /** Draw the hover state, for screenshots. */
    hovered?: boolean;
    /** Called by a click on the icon. */
    onClick?: () => void;
}
export declare function ServerListItem({ name, src, round, badge, stage, activities, unavailable, joinRequest, invitesPaused, note, selected, unread, hovered, onClick, ...badges }: ServerListItemProps): import("react").JSX.Element;
export interface ServerListButtonProps extends BadgesProps {
    /** Such as `clyde` for Direct Messages, `circle-plus` for Add a Server or `compass` for Discover. */
    icon: IconName;
    /** The tooltip and accessible name. */
    label: string;
    /** Draws the tall pill and a blue background. `circle-plus` has no pill. */
    selected?: boolean;
    /** Draw the hover state, for screenshots. */
    hovered?: boolean;
    /** Called by a click on the tile. */
    onClick?: () => void;
}
export declare function ServerListButton({ icon, label, selected, hovered, onClick, ...badges }: ServerListButtonProps): import("react").JSX.Element;
export interface ServerListServer {
    /** The name of the server. Its initials are drawn when there is no `src`. */
    readonly name: string;
    /** The URL of the server icon. */
    readonly src?: string;
}
export interface ServerListFolderProps extends BadgesProps {
    /** The tooltip. Without it, the tooltip lists the names of the servers. */
    name?: string;
    /** Any CSS color for the background and the folder icon. */
    color?: string;
    /** The servers in the folder. The first four are drawn small while it is closed. */
    servers: readonly ServerListServer[];
    /** An icon in a smaller tile in place of the small servers, such as `hourglass` for the servers you asked to join. */
    icon?: IconName;
    /** Starts open. A click opens and closes the folder. */
    defaultOpen?: boolean;
    /** Draws the tall pill while the folder is closed, when one of its servers is open. */
    selected?: boolean;
    /** Draws the short pill while the folder is closed. */
    unread?: boolean;
    /** Draw the hover state, for screenshots. */
    hovered?: boolean;
    /** Called when a click opens or closes the folder. */
    onOpenChange?: (open: boolean) => void;
    /** ServerListItems for the open folder. Without them, `servers` are drawn with only an icon and a name. */
    children?: ReactNode;
}
export declare function ServerListFolder({ name, color, servers, icon, defaultOpen, selected, unread, hovered, onOpenChange, children, ...badges }: ServerListFolderProps): import("react").JSX.Element;
export declare function ServerListSeparator(): import("react").JSX.Element;
export interface ServerListUnavailableProps {
    /** How many servers are down. */
    count: number;
}
export declare function ServerListUnavailable({ count }: ServerListUnavailableProps): import("react").JSX.Element;
export {};
