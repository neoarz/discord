export interface TextDisplayProps {
    /** The text, in Discord Markdown. */
    children: string;
    /** Allows emoji inside link labels, as in a message sent by a webhook. */
    webhook?: boolean;
    /** More classes for the text. */
    className?: string;
}
export declare function TextDisplay({ children, webhook, className }: TextDisplayProps): import("react").JSX.Element;
export declare function TextDisplayUnsupported({ className }: {
    /** Classes for the box. */
    className?: string;
}): import("react").JSX.Element;
