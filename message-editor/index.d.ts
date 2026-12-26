import type { ComponentProps } from 'react';
export interface MessageEditorProps extends Omit<ComponentProps<'div'>, 'onSubmit' | 'defaultValue' | 'children'> {
    /** The text in the box at first, usually the current text of the message. */
    defaultValue?: string;
    /** Draws a red edge. It goes away while you point at the box or type in it. */
    error?: boolean;
    /** Called by Escape and by the cancel link. */
    onCancel?: () => void;
    /** Called with the new text by Enter and by the save link. Shift and Enter start a new line instead. */
    onSubmit?: (content: string) => void;
    /** Called in place of `onSubmit` when the box is empty, because saving an empty message deletes it. */
    onDelete?: () => void;
    /** Called by the emoji button. Open an EmojiPicker there. */
    onEmojiClick?: () => void;
}
/** Takes the place of the text while you edit a message. Pass it to `editor` of a Message. */
export declare function MessageEditor({ defaultValue, error, onCancel, onSubmit, onDelete, onEmojiClick, className, ...props }: MessageEditorProps): import("react").JSX.Element;
