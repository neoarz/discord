export interface GifProps {
    /** The URL of the GIF. */
    src: string;
    /** What the picture shows, for screen readers. */
    description?: string;
    /** The width in pixels, at most 550. Without `height`, a smaller picture keeps its own width. */
    width?: number;
    /** The height in pixels, at most 350. Set it to keep the space free while the picture loads. */
    height?: number;
    /** Set it to `false` to draw the GIF mark that Discord puts on a GIF that stands still. It does not stop the picture itself. */
    playing?: boolean;
    /** Starts with the star filled. */
    defaultFavorite?: boolean;
    /** Shows the star as if the pointer is over the GIF, for screenshots. */
    hovered?: boolean;
    /** Called when the picture is clicked. */
    onOpen?: () => void;
    /** Called by the star, with whether it is a favorite now. */
    onFavoriteChange?: (favorite: boolean) => void;
    /** Classes for the box. */
    className?: string;
}
export declare function Gif({ src, description, width, height, playing, defaultFavorite, hovered, onOpen, onFavoriteChange, className }: GifProps): import("react").JSX.Element;
export interface GifFavoriteButtonProps {
    /** Starts with the star filled. A click fills or empties it. */
    defaultFavorite?: boolean;
    /** Called with whether it is a favorite now. */
    onChange?: (favorite: boolean) => void;
}
export declare function GifFavoriteButton({ defaultFavorite, onChange }: GifFavoriteButtonProps): import("react").JSX.Element;
export declare function GifTag({ className }: {
    /** Classes for the mark, such as its place. */
    className?: string;
}): import("react").JSX.Element;
