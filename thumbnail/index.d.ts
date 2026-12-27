declare const SIZES: {
    readonly sm: "size-10";
    readonly md: "size-[60px]";
    readonly lg: "size-[85px]";
};
declare const RESPONSIVE: {
    readonly 'auto-md': readonly ["sm", "md"];
    readonly 'auto-lg': readonly ["md", "lg"];
};
export interface ThumbnailProps {
    /** The URL of the picture. An empty string shows the icon for a missing picture. */
    src: string;
    /** The alt text, for screen readers. */
    description?: string;
    /** Draws an ALT button that opens the `description`. */
    showAlt?: boolean;
    /** The side of the square: 40, 60 or 85 pixels. `auto-lg` is 85 in a wide message and 60 in a narrow one, `auto-md` is 60 and 40. */
    size?: keyof typeof SIZES | keyof typeof RESPONSIVE;
    /** Blurs it until it is clicked. */
    spoiler?: boolean;
    /** More classes for the box around the picture. */
    className?: string;
    /** Called when the picture is clicked. Discord then opens it over the whole window. */
    onOpen?: () => void;
}
export declare function Thumbnail({ src, description, showAlt, size, spoiler, className, onOpen }: ThumbnailProps): import("react").JSX.Element;
export declare function ThumbnailNotFound({ className }: {
    /** More classes for the box. Set its size here. */
    className?: string;
}): import("react").JSX.Element;
export {};
