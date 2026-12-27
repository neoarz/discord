import { type ComponentProps } from 'react';
export interface GameCardProps extends Omit<ComponentProps<'button'>, 'children'> {
    /** The line under the cover. It is also written on the cover when there is no picture. */
    name: string;
    /** The URL of the cover art, three wide and four high. Another shape is stretched. */
    image?: string;
    /** The URL of the game icon, drawn on a blurred copy of itself when `image` is missing or does not load. */
    iconUrl?: string;
    /** Drawn under the name on the cover, only when neither picture is there. */
    releaseYear?: number;
    /** The place in a list of trending games. It makes the card larger, and is drawn on the cover while you point at it. */
    rank?: number;
    /** Drawn at the bottom of a cover with a `rank` while you point at it, two at most. */
    genres?: readonly string[];
    /** Draw the hover state, for screenshots. */
    hovered?: boolean;
}
export declare function GameCard({ name, image, iconUrl, releaseYear, rank, genres, hovered, className, ...props }: GameCardProps): import("react").JSX.Element;
export interface GameCardRecentProps extends Omit<GameCardProps, 'rank' | 'genres'> {
    /** The line under the name, such as `Last played 2 days ago` or `Playing now`. */
    subtext: string;
    /** The latest news of the game, under the subtext. */
    news?: {
        /** One or two lines. The rest is cut off. */
        readonly text: string;
        /** The URL of a small square picture before the text. It is hidden when it does not load. */
        readonly image?: string;
        /** Describes the news picture to screen readers. */
        readonly imageAlt?: string;
    };
}
export declare function GameCardRecent({ name, image, iconUrl, releaseYear, subtext, news, hovered, className, ...props }: GameCardRecentProps): import("react").JSX.Element;
declare const SKELETONS: {
    readonly cover: "w-42";
    readonly ranked: "w-45";
    readonly recent: "relative min-h-44 w-105 max-w-full items-end rounded-[12px] bg-dc-background-surface-high p-4";
};
export interface GameCardSkeletonProps extends ComponentProps<'div'> {
    /** The card it stands in for: a GameCard, one with a `rank`, or a GameCardRecent. */
    type?: keyof typeof SKELETONS;
}
export declare function GameCardSkeleton({ type, className, ...props }: GameCardSkeletonProps): import("react").JSX.Element;
export {};
