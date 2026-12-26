export interface TextDisplayProps {
    /** The text, in Discord Markdown. */
    children: string;
    /** More classes for the text. */
    className?: string;
}
export declare function TextDisplay({ children, className }: TextDisplayProps): import("react").JSX.Element;
export declare function TextDisplayUnsupported({ className }: {
    /** Classes for the box. */
    className?: string;
}): import("react").JSX.Element;
