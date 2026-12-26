import { type ReactNode } from 'react';
import { type MarkdownType } from './markdown-parser.js';
export interface MarkdownProps {
    /** The text, in Discord Markdown. Mentions use names in place of IDs, such as `<@neo>`. */
    children: string;
    /** Where the text is. Discord allows less formatting in some places than in others. */
    type?: MarkdownType;
    /** Classes for the box around the text. */
    className?: string;
    /** Draws emoji at 48 pixels when the text has nothing else, as in a message. It works for up to 30 emoji. */
    jumboEmoji?: boolean;
    /** Drawn right before the text, on the same line. */
    prefix?: ReactNode;
    /** Drawn right after the text, such as the word edited. */
    suffix?: ReactNode;
}
export declare function Markdown({ children, type, className, jumboEmoji, prefix, suffix }: MarkdownProps): import("react").JSX.Element;
export interface MarkdownInlineProps {
    /** The text, in Discord Markdown. */
    children: string;
    /** Where the text is. Choose a place without headings, lists and quotes to get only inline elements. */
    type?: MarkdownType;
}
/** The same formatting without an element around it, for text inside a line. */
export declare function MarkdownInline({ children, type }: MarkdownInlineProps): import("react").JSX.Element;
