import { type ReactNode } from 'react';
export { EmbedStore, type EmbedStoreProps } from './embed-store.js';
export interface EmbedImage {
    /** The URL of the picture. */
    readonly src: string;
    /** What the picture shows, for screen readers. */
    readonly description?: string;
}
export interface EmbedField {
    /** The bold line above the value. */
    readonly name: string;
    /** The text, in Discord Markdown. */
    readonly value: string;
    /** Shares a row with the inline fields beside it, up to three. */
    readonly inline?: boolean;
}
export interface EmbedProps {
    /** Any CSS color for the left edge. White gives the normal gray, as in Discord. */
    color?: string;
    /** The website of a link, above everything else. */
    provider?: {
        /** The name of the website. */
        readonly name: string;
        /** Makes the name a link. */
        readonly url?: string;
    };
    /** The person or app at the top. */
    author?: {
        /** Plain text beside the picture. */
        readonly name: string;
        /** A small round picture before the name. */
        readonly iconUrl?: string;
        /** Makes the name a link. */
        readonly url?: string;
    };
    /** The large line at the top. */
    title?: string;
    /** Makes the title a link. */
    url?: string;
    /** Leaves the title and description as plain text. Defaults to true for a provider, video or player. */
    plain?: boolean;
    /** The main text, in Discord Markdown unless `plain` is set. */
    description?: string;
    /** Names with a value, below the description. */
    fields?: readonly EmbedField[];
    /** Shows ALT buttons on pictures that have a description. */
    showAlt?: boolean;
    /** The URL of a small picture in the top right corner, at most 80 pixels wide and tall. */
    thumbnail?: string | EmbedImage;
    /** The URL of a large picture below the text, at most 400 by 300 pixels. */
    image?: string | EmbedImage;
    /** Several large pictures in a grid, in place of `image`. Discord draws up to four, as for a post with more than one photo. */
    images?: readonly (string | EmbedImage)[];
    /** A VideoPlayer or an AudioPlayer in place of the picture, such as after a click on the play button. */
    player?: ReactNode;
    /** Draws a play button over `image`, and one that opens the video in the browser. */
    video?: {
        /** The page that opens in the browser. */
        readonly url: string;
        /** Called by the play button. */
        readonly onPlay?: () => void;
    };
    /** The small line at the bottom. */
    footer?: {
        /** Plain text. */
        readonly text: string;
        /** A small round picture before the text. */
        readonly iconUrl?: string;
    };
    /** The time at the end of the footer, as you want it written, such as `Today at 11:36 AM`. */
    timestamp?: string;
    /** Called with the URL of the large or small picture that was clicked. Discord then opens it over the whole window. */
    onImageClick?: (src: string) => void;
    /** Called by the button that removes the embed. It is shown while you point at the embed, and only when this is set. */
    onRemove?: () => void;
    /** Classes for the outer box. */
    className?: string;
}
export declare function Embed({ color, provider, author, title, url, description, fields, showAlt, thumbnail, image: givenImage, images, player, video, plain, footer, timestamp, onImageClick, onRemove, className }: EmbedProps): import("react").JSX.Element;
