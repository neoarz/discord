declare const STYLES: readonly [{
    readonly name: "bold";
    readonly icon: "bold";
    readonly label: "Bold";
}, {
    readonly name: "italic";
    readonly icon: "italic";
    readonly label: "Italic";
}, {
    readonly name: "underline";
    readonly icon: "underline";
    readonly label: "Underline";
}, {
    readonly name: "strikethrough";
    readonly icon: "strikethrough";
    readonly label: "Strikethrough";
}, {
    readonly name: "quote";
    readonly icon: "quote";
    readonly label: "Quote";
}, {
    readonly name: "code";
    readonly icon: "angle-brackets";
    readonly label: "Code";
}, {
    readonly name: "spoiler";
    readonly icon: "eye";
    readonly label: "Spoiler";
}];
export type FormattingToolbarStyle = (typeof STYLES)[number]['name'];
export interface FormattingToolbarProps {
    /** The buttons that look pressed: the styles the selected text already has. */
    selected?: readonly FormattingToolbarStyle[];
    /** The buttons to leave out, for an editor that does not know these styles. */
    excluded?: readonly FormattingToolbarStyle[];
    /** `floating` is dark with a small arrow below, for a spot above the selected text. `inline` is a bar on top of an editor, with an emoji button at the end. */
    type?: 'floating' | 'inline';
    /** Classes for the outside, such as its position. */
    className?: string;
    /** Called with the name of the style, such as `bold`. Change the text and `selected` yourself. */
    onSelect?: (style: FormattingToolbarStyle) => void;
    /** Called by the emoji button. Only `inline` has it. */
    onEmoji?: () => void;
}
export declare function FormattingToolbar({ selected, excluded, type, className, onSelect, onEmoji }: FormattingToolbarProps): import("react").JSX.Element;
export {};
