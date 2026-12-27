import { type ComponentProps } from 'react';
declare const TYPES: {
    readonly verified: {
        readonly label: "Verified";
        readonly className: "text-dc-green-360";
    };
    readonly partner: {
        readonly label: "Discord Partner";
        readonly className: "text-dc-brand-500";
    };
    readonly 'verified-partner': {
        readonly label: "Verified & Partnered";
        readonly className: "text-dc-green-360";
    };
    readonly staff: {
        readonly label: "Internal Employee (Staff)";
        readonly className: "text-dc-icon-muted";
    };
    readonly hub: {
        readonly label: "Student Hub";
        readonly className: "text-white";
    };
    readonly 'verified-hub': {
        readonly label: "Verified Student Hub";
        readonly className: "text-white";
    };
    readonly community: {
        readonly label: "Community Server";
        readonly className: "text-white dc-light:text-dc-primary-500";
    };
    readonly discoverable: {
        readonly label: "Discoverable Server";
        readonly className: "";
    };
};
declare const ACCESS: {
    readonly public: "Anyone can join this server.";
    readonly apply: "People must submit an application to join.";
    readonly invite: "People with an invite link can join.";
};
export interface ServerBadgeProps {
    /** What Discord says about the server. It sets the sign, the color and the tooltip. */
    type: keyof typeof TYPES;
    /** The size in pixels. By default it is 16, 18 in a channel header and 20 in a server list tooltip. */
    size?: number;
    /** Who can join. It makes the tooltip say what kind of server it is, and adds this in words. */
    access?: keyof typeof ACCESS;
    /** The boosts of the server, for a line at the end of the tooltip. It also colors the star of `community`. */
    boosts?: {
        /** The boost level of the server. */
        readonly level: 1 | 2 | 3;
        /** How many boosts it has. */
        readonly count: number;
    };
    /** Classes for the badge. A text color replaces the color of the star. */
    className?: string;
}
export declare function ServerBadge({ type, access, boosts, size, className }: ServerBadgeProps): import("react").JSX.Element;
export interface ServerBadgeStarProps extends ComponentProps<'span'> {
    /** Fills the star with the purple and pink of a boosted server. */
    boosted?: boolean;
}
export declare function ServerBadgeStar({ boosted, className, children, ...props }: ServerBadgeStarProps): import("react").JSX.Element;
export {};
