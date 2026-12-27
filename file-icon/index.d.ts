declare const SIZES: {
    readonly sm: 24;
    readonly md: 30;
    readonly lg: 72;
};
export interface FileIconProps {
    /** The file name. Its extension picks the symbol, and capital letters do not matter. */
    name: string;
    /** The media type, such as `image/png`. It goes before the extension, and only this gives the symbols for pictures, videos and Photoshop files. */
    contentType?: string;
    /** Its width: 24, 30 or 72 pixels. The height is a third more. */
    size?: keyof typeof SIZES;
    /** Expose the file type to screen readers and as the hover title, as in an attachment. */
    showType?: boolean;
    /** Classes for the picture. */
    className?: string;
}
export declare function FileIcon({ name, contentType, size, showType, className }: FileIconProps): import("react").JSX.Element;
export {};
