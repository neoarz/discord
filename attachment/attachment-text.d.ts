import { type ReactNode } from 'react';
export interface AttachmentTextProps {
    /** The file name. Its ending picks the language of the colors. */
    name: string;
    /** The size as you want it written, such as `2.4 KB`. */
    fileSize: string;
    /** The text of the file. Six lines are drawn at first, and 100 when it is open. Leave it out while it loads. */
    content?: string;
    /** The language of the colors, such as `ts`, in place of the one the name stands for. */
    language?: string;
    /** Breaks lines that are too long. Without it, they scroll sideways. */
    wrap?: boolean;
    /** The size of what is not loaded, such as `48 KB`. Discord loads the first 50 KB. */
    bytesLeft?: string;
    /** Your own drawing of the text, in place of the code. Discord draws a Markdown file with its headings and lists. */
    rendered?: ReactNode | ((text: string, remainder: string) => ReactNode);
    /** Leaves out the space above that separates it from the text of a message. */
    flush?: boolean;
    /** Starts with 100 lines in place of six. */
    defaultExpanded?: boolean;
    /** What the button with the angle brackets opens. In Discord that is a list of languages. */
    languageMenu?: ReactNode;
    /** What the button with the three dots opens, such as a ContextMenu with Download and Wrap Text. */
    moreMenu?: ReactNode;
    /** Called by the button that opens the file over the whole window. */
    onView?: () => void;
}
export declare function AttachmentText({ name, fileSize, content, language, wrap, bytesLeft, rendered, flush, defaultExpanded, languageMenu, moreMenu, onView }: AttachmentTextProps): import("react").JSX.Element;
