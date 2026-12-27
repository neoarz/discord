import { type ComponentProps } from 'react';
export interface TextAreaProps extends ComponentProps<'textarea'> {
    /** Shows the number of characters under the box, with `maxLength` beside it if you set that. */
    showCharacterCount?: boolean;
    /** Grows with its text, then scrolls. `rows` is its smallest height, `maxRows` its largest. */
    autosize?: boolean;
    /** How many lines `autosize` can grow to. The default is 15 rows. */
    maxRows?: number;
}
export declare function TextArea({ showCharacterCount, autosize, maxRows, rows, style, className, value, defaultValue, onChange, ...props }: TextAreaProps): import("react").JSX.Element;
