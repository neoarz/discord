export interface GifPickerCategory {
    /** The words in the middle of the picture. Different for each category. */
    readonly name: string;
    /** The URL of the picture, GIF or video behind the words. */
    readonly image: string;
    /** `favorites` covers the picture in blurple. `trending` puts a chart icon before the words. */
    readonly type?: 'favorites' | 'trending';
}
export interface GifPickerResult {
    /** The URL of the GIF. An `mp4` or `webm` plays as a video without sound. */
    readonly src: string;
    /** What it shows, read by screen readers. Different for each result. */
    readonly description: string;
    /** The height divided by the width, so the place has its size before the GIF loads. */
    readonly ratio: number;
    /** Fills the star in the corner at first. The star shows while you point at the GIF. */
    readonly favorite?: boolean;
}
export interface GifPickerProps {
    /** The large tiles you see first, two in a row. */
    categories?: readonly GifPickerCategory[];
    /** GIFs in two columns, in place of the categories. An empty list says that nothing matches. */
    results?: readonly GifPickerResult[];
    /** Heading for Trending GIFs or Favorites. Use `query` for any other category. */
    title?: string;
    /** The open category is your favorites: the search bar stands beside the `title`. With empty `results` it explains how to add a favorite. */
    favorites?: boolean;
    /** Draws gray tiles in place of the categories or results. */
    loading?: boolean;
    /** The text in the search bar at first. The search does not filter the `results`. */
    defaultQuery?: string;
    /** Search text you control, such as the name of a category. */
    query?: string;
    /** Up to five alternative searches to offer below the results. */
    suggestions?: readonly string[];
    /** Called with the text in the search bar when it changes. Load new `results` then. */
    onQueryChange?: (query: string) => void;
    /** Called by the back arrow, which is there with a `title` or `results`. The arrow also empties the search bar. */
    onBack?: () => void;
    /** Called with the name of the category you click. */
    onSelectCategory?: (name: string) => void;
    /** Called with the result you click. */
    onSelect?: (result: GifPickerResult) => void;
    /** Called by the star of a result, with whether it is a favorite now. */
    onFavoriteChange?: (result: GifPickerResult, favorite: boolean) => void;
    /** Classes for the outer box. */
    className?: string;
}
/** Fills an ExpressionPicker. */
export declare function GifPicker({ categories, results, title, favorites, loading, defaultQuery, query: controlledQuery, suggestions, onQueryChange, onBack, onSelectCategory, onSelect, onFavoriteChange, className }: GifPickerProps): import("react").JSX.Element;
