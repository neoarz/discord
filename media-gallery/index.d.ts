export interface MediaGalleryImage {
    /** The URL of the picture. An empty string shows the icon for a missing picture. */
    readonly src: string;
    /** The alt text, for screen readers. */
    readonly description?: string;
    /** Blurs this picture until it is clicked. */
    readonly spoiler?: boolean;
    /** Makes it a video of this many seconds, with a play button. `src` is then the picture that stands for it. */
    readonly durationSeconds?: number;
}
export interface MediaGalleryProps {
    /** Draws an ALT button for each description. On video it appears with the controls. */
    showAlt?: boolean;
    /** The pictures and videos, in order. A URL is enough when a picture needs no other fields. */
    images: readonly (string | MediaGalleryImage)[];
    /** Called with the place of the picture that was clicked, counted from 0. Discord then opens it over the whole window. */
    onOpen?: (index: number) => void;
    /** Classes for the box. */
    className?: string;
}
export declare function MediaGallery({ images, showAlt, onOpen, className }: MediaGalleryProps): import("react").JSX.Element | null;
