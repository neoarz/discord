import { type ComponentProps, type ReactNode } from 'react';
type SharedProps = Pick<ComponentProps<'input'>, 'id' | 'name' | 'placeholder' | 'maxLength' | 'disabled' | 'readOnly' | 'aria-label' | 'aria-labelledby' | 'aria-describedby' | 'aria-invalid'>;
export interface EditableTextProps extends SharedProps {
    /** The text. Change it yourself in `onChange` or `onCommit`. */
    value?: string;
    /** The text at first, when you do not set `value`. */
    defaultValue?: string;
    /** Lets the text have several lines. Enter then makes a new line and does not save. */
    multiline?: boolean;
    /** Makes it only as wide as its text. */
    fitContent?: boolean;
    /** A button at the end, such as a small [Button](/components/button) with an icon. It appears while you point at the text or edit it. */
    trailing?: ReactNode;
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
    /** Called with the text while someone types. */
    onChange?: (value: string) => void;
    /** Called with the new text by Enter and by leaving the field. */
    onCommit?: (value: string) => void;
    /** Classes for the box, such as a larger text size. */
    className?: string;
}
export declare function EditableText({ value, defaultValue, multiline, fitContent, trailing, hovered, onChange, onCommit, className, ...props }: EditableTextProps): import("react").JSX.Element;
export {};
