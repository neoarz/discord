import type { ReactNode } from 'react';
export interface EmptyStateProps {
    /** The URL of the picture above the title. */
    image?: string;
    /** The URL of a picture that replaces `image` in the light theme. */
    imageLight?: string;
    /** The width of the picture in pixels. It does not shrink in a narrow place. */
    imageWidth?: number;
    /** The height of the picture in pixels. The space stays empty when the picture does not load. */
    imageHeight?: number;
    /** The heading under the picture. */
    title?: string;
    /** Buttons in a row under the text. */
    actions?: ReactNode;
    /** Classes for the outer box, which is at most 440 pixels wide and centers its content. */
    className?: string;
    /** The text under the title. */
    children?: ReactNode;
}
export declare function EmptyState({ image, imageLight, imageWidth, imageHeight, title, actions, className, children }: EmptyStateProps): import("react").JSX.Element;
