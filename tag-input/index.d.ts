import { type ComponentProps } from 'react';
export interface TagInputProps extends Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'type'> {
    /** The words in the box. Change them yourself in `onChange`. */
    value?: readonly string[];
    /** The words that are in the box at first, when you do not set `value`. */
    defaultValue?: readonly string[];
    /** The words that are marked red. They stay in the box until someone removes them. */
    invalidValues?: readonly string[];
    /** The most words. It shows a count in the corner, and leaves out words above it. */
    maxValues?: number;
    /** Called with all words when one is added or removed. */
    onChange?: (value: readonly string[]) => void;
}
export declare function TagInput({ value, defaultValue, invalidValues, maxValues, placeholder, disabled, onChange, className, ...props }: TagInputProps): import("react").JSX.Element;
