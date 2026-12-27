export { AttachmentText, type AttachmentTextProps } from './attachment-text.js';
declare const ACTIONS: {
    readonly edit: {
        readonly icon: "pencil";
        readonly label: "Modify Attachment";
        readonly className: "";
    };
    readonly delete: {
        readonly icon: "trash";
        readonly label: "Delete";
        readonly className: "dc-hover:bg-dc-control-critical-primary-background dc-hover:text-dc-control-critical-primary-text active:bg-dc-control-critical-primary-background-active active:text-white";
    };
    readonly download: {
        readonly icon: "download";
        readonly label: "Download";
        readonly className: "";
    };
};
export type AttachmentAction = keyof typeof ACTIONS;
export interface AttachmentActionsProps {
    /** The buttons, from left to right. When they do not fit, the first ones are left out. */
    actions?: readonly AttachmentAction[];
    /** Classes for the row. It is invisible until something in it has focus, so add `opacity-100` to show it. */
    className?: string;
    /** Places the row inside the corner, as on a picture or video. Without it, the row sticks out of the corner, as on a file. */
    visual?: boolean;
    /** Called with the button that was clicked. */
    onAction?: (action: AttachmentAction) => void;
}
export declare function AttachmentActions({ actions, className, onAction, visual }: AttachmentActionsProps): import("react").JSX.Element;
export interface AttachmentProps {
    /** The file name. Its ending picks the icon. While several files upload, Discord writes `Uploading 3 Files` here. */
    name: string;
    /** The size as you want it written, such as `2.4 KB`. During an upload it is hidden at 0 and at 100 percent. */
    fileSize: string;
    /** How much is uploaded, from 0 to 100. It draws a bar in place of the size, and at 100 the word Processing. */
    progress?: number;
    /** How many files are ready to upload. It is written in place of the bar. */
    preparing?: {
        /** How many files are ready. */
        readonly done: number;
        /** How many files there are. With only one, the numbers are left out. */
        readonly total: number;
    };
    /** Writes that the upload failed. */
    failed?: boolean;
    /** The buttons in the corner while you point at the file. Without it there is only `download`. An upload has none. */
    actions?: readonly AttachmentAction[];
    /** Called with the button that was clicked. */
    onAction?: (action: AttachmentAction) => void;
    /** Called when the file name is clicked. An upload has no link. */
    onOpen?: () => void;
    /** Called by the cross of an upload, which stops it or removes one that failed. */
    onCancel?: () => void;
    /** Shows the buttons as if the pointer is over the file, for screenshots. */
    hovered?: boolean;
    /** Leaves out the space above that separates it from the text of a message. */
    flush?: boolean;
    /** Classes for the box. */
    className?: string;
}
export declare function Attachment({ name, fileSize, progress, preparing, failed, actions, onAction, onOpen, onCancel, hovered, flush, className }: AttachmentProps): import("react").JSX.Element;
export interface AttachmentImageErrorProps {
    /** The width the picture would have, in pixels. It is drawn at most 550 wide. */
    width?: number;
    /** The height the picture would have, in pixels. Without it, the box is 16 by 9. It is drawn at most 350 high. */
    height?: number;
    /** What the picture would show, for screen readers. */
    alt?: string;
    /** Classes for the box. */
    className?: string;
}
export declare function AttachmentImageError({ width, height, alt, className }: AttachmentImageErrorProps): import("react").JSX.Element;
export declare function AttachmentLoading(): import("react").JSX.Element;
export interface AttachmentImageProps {
    /** The URL of the picture. */
    src: string;
    /** The most it is wide, in pixels. It never gets wider than 550, or higher than 350. */
    width?: number;
    /** The height of the picture in pixels. Reserves its space while loading and if it fails. */
    height?: number;
    /** What the picture shows, for screen readers and for `showAlt`. */
    alt?: string;
    /** Draws the ALT button, which opens the text of `alt`. It needs `alt`. */
    showAlt?: boolean;
    /** The buttons in the corner while you point at the picture. Without it there are none. */
    actions?: readonly AttachmentAction[];
    /** Called with the button that was clicked. */
    onAction?: (action: AttachmentAction) => void;
    /** Called when the picture is clicked. Discord then opens it over the whole window. */
    onOpen?: () => void;
    /** Shows the buttons as if the pointer is over the picture, for screenshots. */
    hovered?: boolean;
}
export declare function AttachmentImage({ src, width, height, alt, showAlt, actions, onAction, onOpen, hovered }: AttachmentImageProps): import("react").JSX.Element;
export interface AttachmentAltButtonProps {
    /** Classes for the button, such as its position over a video. */
    className?: string;
    /** The description that opens beside the button. */
    children: string;
    /** `sm` is for small pictures. */
    size?: 'sm' | 'md';
}
export declare function AttachmentAltButton({ children, size, className }: AttachmentAltButtonProps): import("react").JSX.Element;
