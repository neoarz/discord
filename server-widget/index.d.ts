import type { ComponentProps, ReactNode } from 'react';
import type { User } from '../avatar/index.js';
export interface ServerWidgetProps extends ComponentProps<'section'> {
    /** The number at the top. It is not counted from the children. */
    onlineCount: number;
    /** Draws a spinner in place of the children, shows 0 at the top and hides the button. */
    loading?: boolean;
    /** Shows the Join Discord button. Turn it off for a server without an invite channel. */
    joinable?: boolean;
    /** Called by the Join Discord button. */
    onJoin?: () => void;
}
/** Children are ServerWidgetChannels, then a ServerWidgetMembers. */
export declare function ServerWidget({ onlineCount, loading, joinable, onJoin, className, children, ...props }: ServerWidgetProps): import("react").JSX.Element;
export interface ServerWidgetChannelProps {
    /** The name of the voice channel. */
    name: string;
    /** ServerWidgetItems for the people in the channel. */
    children?: ReactNode;
}
export declare function ServerWidgetChannel({ name, children }: ServerWidgetChannelProps): import("react").JSX.Element;
/** Everyone who is online. Children are ServerWidgetItems. */
export declare function ServerWidgetMembers({ children }: {
    /** ServerWidgetItems for everyone who is online. */
    children?: ReactNode;
}): import("react").JSX.Element;
declare const STATUS_CLASSES: {
    readonly online: "bg-[#24934e] dc-light:bg-[#23a55a]";
    readonly idle: "bg-[#af7615] dc-light:bg-[#f0b232]";
    readonly dnd: "bg-[#da373c] dc-light:bg-[#f23f43]";
    readonly offline: "bg-[#80848e]";
};
export interface ServerWidgetItemProps {
    /** The picture and name. Nothing else of the user is drawn. */
    user: User;
    /** The dot on the picture. Leave it out for people in a voice channel, as Discord does. */
    status?: keyof typeof STATUS_CLASSES;
    /** The game someone plays, at the right. */
    activity?: string;
    /** Draws a crossed out microphone. */
    muted?: boolean;
    /** Draws crossed out headphones. Unlike in the app, the microphone needs `muted` too. */
    deafened?: boolean;
}
export declare function ServerWidgetItem({ user, status, activity, muted, deafened }: ServerWidgetItemProps): import("react").JSX.Element;
export {};
