export interface AppColorPickerProps {
    /** The color, as a hex code with six digits such as `#5865f2`, or `null` for none. Change it yourself in `onChange`. */
    value?: string | null;
    /** The color at first, when you do not set `value`. */
    defaultValue?: string;
    /** Shows a button that removes the color, for a field that can stay empty. */
    clearable?: boolean;
    /** Keeps the picker open, for screenshots. */
    open?: boolean;
    /** Draws a red border. */
    'aria-invalid'?: boolean;
    /** The id of the text that names the field. An AppField sets it for you. */
    'aria-labelledby'?: string;
    /** Classes for the box. */
    className?: string;
    /** Called with the new hex code, or with `null` when the color was removed. */
    onChange?: (color: string | null) => void;
}
export declare function AppColorPicker({ value, defaultValue, clearable, open, 'aria-invalid': isInvalid, 'aria-labelledby': labelId, className, onChange }: AppColorPickerProps): import("react").JSX.Element;
