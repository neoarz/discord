import { type ComponentProps } from 'react';
import { type SelectOption } from './select-list.js';
export { SelectBox, SelectList, SelectOptionContent, nextOption, selectValue, useSelectPopover, type SelectOption } from './select-list.js';
export interface SelectProps extends Omit<ComponentProps<'button'>, 'value' | 'defaultValue' | 'onChange' | 'children'> {
    /** The choices in the list. */
    options?: readonly SelectOption[];
    /** The `value` of the selected option, or an array of them with `multiple`. Change it yourself in `onChange`. */
    value?: string | readonly string[];
    /** What is selected at first, when you do not set `value`. */
    defaultValue?: string | readonly string[];
    /** Lets people select more than one option. Each one becomes a tag in the box. */
    multiple?: boolean;
    /** The text in the box while nothing is selected. It is also the accessible name if you do not set `aria-label`. */
    placeholder?: string;
    /** Shows a button that removes the whole selection. Escape does the same while the list is closed. */
    clearable?: boolean;
    /** Lets the tags of `multiple` go on in a second line. Without it, they are cut off at the edge. */
    wrapTags?: boolean;
    /** Shows moving dots in the list in place of the options. */
    loading?: boolean;
    /** Shows the selection in a box that cannot be opened, without dimming it. */
    readOnly?: boolean;
    /** How many options fit in the list before it scrolls. Without it, that is 5. */
    maxVisible?: number;
    /** Draws the list open under the box, for screenshots. */
    open?: boolean;
    /** Called with the values of all selected options. It is always an array, also without `multiple`. */
    onChange?: (value: readonly string[]) => void;
}
/** Discord's own select menu. The one in an app's message is AppSelect. */
export declare function Select({ options, value, defaultValue, multiple, placeholder, clearable, wrapTags, loading, readOnly, maxVisible, open, disabled, onClick, onKeyDown, onChange, className, ...props }: SelectProps): import("react").JSX.Element;
export interface SelectTagProps {
    /** The selected option. Its label and picture are shown. */
    option: SelectOption;
    /** Dims the tag. It cannot be removed. */
    disabled?: boolean;
    /** Called by the remove button of the tag. */
    onRemove: () => void;
}
export declare function SelectTag({ option: { label, icon, emoji, avatar, image }, disabled, onRemove }: SelectTagProps): import("react").JSX.Element;
