import { type ComponentProps } from 'react';
export interface CustomColorPickerProps extends Omit<ComponentProps<'div'>, 'color' | 'onChange'> {
    /** The color, as a hex code with six digits such as `#5865f2`. Change it yourself in `onChange`. */
    color?: string;
    /** The color at first, when you do not set `color`. */
    defaultColor?: string;
    /** Hex codes for a row of swatches under the code field. */
    suggestedColors?: readonly string[];
    /** Called with the new hex code while someone drags, types a full code or clicks a swatch. */
    onChange?: (color: string) => void;
    /** Called by the eyedropper button in the code field, shown only when this is set. Picking the color is up to you. */
    onPickFromScreen?: () => void;
}
export declare function CustomColorPicker({ color, defaultColor, suggestedColors, onChange, onPickFromScreen, className, ...props }: CustomColorPickerProps): import("react").JSX.Element;
