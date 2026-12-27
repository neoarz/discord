import { type ComponentProps } from 'react';
export interface TagInputError {
    /** Why the word is invalid. */
    message: string;
    /** The first character to highlight, starting at zero. */
    offset?: number;
    /** How many characters to highlight. Without it, the rest of the word is marked. */
    length?: number;
}
export interface TagInputProps extends Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'type'> {
    /** The words in the box. Change them yourself in `onChange`. */
    value?: readonly string[];
    /** The words that are in the box at first, when you do not set `value`. */
    defaultValue?: readonly string[];
    /** The words that are marked red. They stay in the box until someone removes them. */
    invalidValues?: readonly string[];
    /** An error per word. The last word's error appears for five seconds. */
    errors?: Readonly<Record<string, TagInputError>>;
    /** The limit shown beside the count. Extra words stay in the box for validation. */
    maxValues?: number;
    /** Called with all words after an addition, edit or removal. */
    onChange?: (value: readonly string[]) => void;
}
export declare function TagInput({ value, defaultValue, invalidValues, errors, maxValues, placeholder, disabled, onChange, onBlur, onKeyDown, onPaste, className, ...props }: TagInputProps): import("react").JSX.Element;
