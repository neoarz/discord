import { type ComponentProps } from 'react';
import { type SelectOption } from '../select/index.js';
export interface ComboboxProps extends Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'type' | 'size'> {
    /** The choices in the list. Typing filters them by `label`. */
    options?: readonly SelectOption[];
    /** The `value` of the selected option, or an array of them with `multiple`. Change it yourself in `onChange`. */
    value?: string | readonly string[];
    /** What is selected at first, when you do not set `value`. */
    defaultValue?: string | readonly string[];
    /** The text that is typed in the box at first. It already filters the list. */
    defaultQuery?: string;
    /** Lets people select more than one option. Each one becomes a tag in the box. */
    multiple?: boolean;
    /** Shows a button that removes the whole selection. Escape does the same while the list is closed. */
    clearable?: boolean;
    /** Lets the tags of `multiple` go on in a second line. Without it, they are cut off at the edge. */
    wrapTags?: boolean;
    /** Draws the tags of `multiple` in the box. Turn it off when you show the selection somewhere else. */
    showTags?: boolean;
    /** Draws the arrow at the end of the box. */
    showArrow?: boolean;
    /** Shows moving dots in the list in place of the options. */
    loading?: boolean;
    /** How many options fit in the list before it scrolls. Without it, that is 5. */
    maxVisible?: number;
    /** Draws the list open under the box, for screenshots. */
    open?: boolean;
    /** Called with the values of all selected options. It is always an array, also without `multiple`. */
    onChange?: (value: readonly string[]) => void;
    /** Called with the typed text, so that you can load options that match. */
    onQueryChange?: (query: string) => void;
}
export declare function Combobox({ options, value, defaultValue, defaultQuery, multiple, placeholder, clearable, wrapTags, showTags, showArrow, loading, maxVisible, open, disabled, name, form, autoComplete, onBlur, onFocus, onClick, onKeyDown, onChange, onQueryChange, className, ...props }: ComboboxProps): import("react").JSX.Element;
