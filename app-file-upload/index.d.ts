export interface AppFileUploadFile {
    /** The name of the file. Its ending helps choose the icon. */
    readonly name: string;
    /** The media type from File.type. It picks the icon for pictures, videos and Photoshop files. */
    readonly contentType?: string;
    /** The URL of a small picture, for an image. */
    readonly src?: string;
}
export interface AppFileUploadProps {
    /** The files that were added. Change them yourself in `onSelect` and `onRemove`. */
    files?: readonly AppFileUploadFile[];
    /** The fewest files the app wants. It only changes the text. */
    minFiles?: number;
    /** The most files. With 1, the file takes the place of the field, and with more they stand below it. */
    maxFiles?: number;
    /** The kinds that fit: `image`, `video`, `audio`, or an ending such as `.pdf`. Without it, every file does. */
    fileTypes?: readonly string[];
    /** The largest size of a file, as it is written in the field. */
    maxSize?: string;
    /** Draws the field as if a file is dragged over it, for screenshots. */
    selected?: boolean;
    /** Draws a red border. */
    'aria-invalid'?: boolean;
    /** The id of the text that names the field. An AppField sets it for you. */
    'aria-labelledby'?: string;
    /** Classes for the box. */
    className?: string;
    /** Called with the files that were dropped or chosen, if all of them fit. */
    onSelect?: (files: readonly File[]) => void;
    /** Called in place of `onSelect` when there are too many files or one has the wrong type. Discord then opens a window that says so. */
    onReject?: (reason: 'count' | 'type') => void;
    /** Called by the trash button with the place of the file in `files`, counted from 0. */
    onRemove?: (index: number) => void;
}
export declare function AppFileUpload({ files, minFiles, maxFiles, fileTypes, maxSize, selected, 'aria-invalid': isInvalid, 'aria-labelledby': labelId, className, onSelect, onReject, onRemove }: AppFileUploadProps): import("react").JSX.Element;
