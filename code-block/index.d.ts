export interface HighlightedCode {
    /** Undefined until it is colored, for a language Discord does not know, and when the highlighter could not load. */
    readonly html?: string;
    readonly isPending: boolean;
    /** The highlighter could not load. */
    readonly isFailed: boolean;
}
/** Discord's coloring, for code that is not in a CodeBlock. */
export declare function useHighlight(code: string, language?: string): HighlightedCode;
export interface CodeBlockProps {
    /** The code. */
    children: string;
    /** Any name that works after the three backticks in Discord, such as `ts`, or `ansi` for the color codes of a terminal. Without it, or with an unknown name, the code has no colors. */
    language?: string;
    /** Shows the copy button as if the pointer is over the code, for screenshots. */
    hovered?: boolean;
    /** Classes for the outer box. Without them it is at most 90% wide. */
    className?: string;
}
export declare function CodeBlock({ children, language, hovered, className }: CodeBlockProps): import("react").JSX.Element;
