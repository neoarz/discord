import { type ReactNode } from 'react';
import { type ServerBadgeProps } from '../server-badge/index.js';
export interface EmojiPopoutProps {
    /** `sticker` changes the wording, and writes the name without colons. */
    type?: 'emoji' | 'sticker';
    /** The name without colons. */
    name: string;
    /** A Unicode emoji or the URL of a picture. */
    value: string;
    /** Who can use it, such as `A default emoji. You can use this emoji everywhere on Discord.` */
    description: string;
    /** Shows the loading shape while Discord looks up the source. */
    loading?: boolean;
    /** The server it comes from, in a darker part at the bottom. */
    server?: EmojiPopoutServer;
    /** Draws a button with this text, such as `Join Server` or `Get Nitro`. */
    actionLabel?: string;
    /** Choose the Join Server or Get Nitro style for your own button wording. */
    actionKind?: 'join' | 'nitro' | 'other';
    /** Called by the button that `actionLabel` adds. */
    onAction?: () => void;
    /** Classes for the box. */
    className?: string;
}
export interface EmojiPopoutServer {
    /** The name of the server. */
    readonly name: string;
    /** The URL of its picture. Without it, the initials are drawn. */
    readonly iconUrl?: string;
    /** You are a member. It changes the wording and hides `more`. */
    readonly joined?: boolean;
    /** How many members are online. Without it, the server is called invite-only. */
    readonly onlineCount?: number;
    /** The mark before the name of the server. */
    readonly badge?: ServerBadgeProps['type'];
    /** Its other emoji or stickers, behind a button that shows them. The first 12 are drawn. A string is the URL of a picture without a tooltip. */
    readonly more?: readonly (string | EmojiPopoutImage)[];
    /** Called when its name or picture is clicked. Without it, they are not buttons. */
    readonly onOpen?: () => void;
    /** Called by the Join Server link of a discoverable server you have not joined. */
    readonly onJoin?: () => void;
}
export interface EmojiPopoutImage {
    /** The name in the tooltip, without colons. */
    readonly name: string;
    /** The URL of the picture. */
    readonly value: string;
}
export declare function EmojiPopout({ type, name, value, description, loading, server, actionLabel, actionKind, onAction, className }: EmojiPopoutProps): import("react").JSX.Element;
export interface EmojiPopoutPanelProps {
    /** The name of the box for screen readers. */
    label: string;
    /** Classes for the box, such as its padding. */
    className?: string;
    /** Anything you want in the box. */
    children: ReactNode;
}
export declare function EmojiPopoutPanel({ label, className, children }: EmojiPopoutPanelProps): import("react").JSX.Element;
