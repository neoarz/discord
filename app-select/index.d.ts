export { AppSelectSearch, type AppSelectSearchOption, type AppSelectSearchProps } from './app-select-search.js';
export interface AppSelectOption {
    /** Tells the options apart. Without it the `label` is used, so two options with the same label need it. */
    readonly value?: string;
    /** The name of the option, on one line. */
    readonly label: string;
    /** A smaller text under the label. */
    readonly description?: string;
    /** An emoji before the label, or the URL of a custom one. */
    readonly emoji?: string;
    /** Dims the option. It cannot be selected. */
    readonly disabled?: boolean;
}
export interface AppSelectProps {
    /** The choices, in the order you give them. Without any, the menu does not open. */
    options?: readonly AppSelectOption[];
    /** The `value` of the selected option, or an array of them with `multiple`. Change it yourself in `onChange`. */
    value?: string | readonly string[];
    /** What is selected at first, when you do not set `value`. An array with `multiple`. */
    defaultValue?: string | readonly string[];
    /** Lets people select more than one option. They are drawn as tags in the field. */
    multiple?: boolean;
    /** The most options that can be selected with `multiple`. The others are dimmed then. */
    maxValues?: number;
    /** Selecting the same option again empties the field. With `multiple`, that always works. */
    clearable?: boolean;
    /** The text while nothing is selected. */
    placeholder?: string;
    /** Draws the menu open under the field, for screenshots. */
    open?: boolean;
    /** Draws moving dots in place of the arrow, until the app answers. */
    loading?: boolean;
    /** A red line under the field, such as `This interaction failed`. */
    error?: string;
    /** Dims the field. It cannot be opened. */
    disabled?: boolean;
    /** Called with a list of the selected values, even when only one can be selected. The list is empty after the selection is cleared. */
    onChange?: (value: readonly string[]) => void;
    /** The id of the text that names the field. An AppField sets it for you. */
    'aria-labelledby'?: string;
    /** More classes for the box around the field. It is at most 400 pixels wide, except in an AppField. */
    className?: string;
}
export declare function AppSelect({ options, value, defaultValue, multiple, maxValues, clearable, placeholder, open, loading, error, disabled, onChange, 'aria-labelledby': labelId, className }: AppSelectProps): import("react").JSX.Element;
export declare function AppSelectError({ children, className }: {
    /** What went wrong. */
    children: string;
    /** Classes for the error line. */
    className?: string;
}): import("react").JSX.Element;
