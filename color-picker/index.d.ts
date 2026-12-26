import { type ComponentProps } from 'react';
export interface ColorPickerProps extends Omit<ComponentProps<'div'>, 'color' | 'defaultValue' | 'onChange'> {
    /** The chosen color, as a hex code with six digits such as `#3498db`. Change it yourself in `onChange`. */
    color?: string;
    /** The color that is chosen at first, when you do not set `color`. Without it, that is `defaultColor`. */
    defaultValue?: string;
    /** The color of the first large swatch, as a hex code with six digits. Without it, that is the gray `#99aab5`. */
    defaultColor?: string;
    /** The small swatches as hex codes with six digits, split into two rows. Without it, they are the 20 colors Discord offers for a role. */
    colors?: readonly string[];
    /** Puts all small swatches in one row and leaves out the two large ones. */
    singleRow?: boolean;
    /** Dims all swatches. No color can be chosen. */
    disabled?: boolean;
    /** Draws the panel for a custom color open under the swatches, for screenshots. */
    open?: boolean;
    /** Called with the hex code of the new color. */
    onChange?: (color: string) => void;
}
export declare function ColorPicker({ color, defaultColor, defaultValue, colors, singleRow, disabled, open, onChange, className, ...props }: ColorPickerProps): import("react").JSX.Element;
type GradientColors = readonly [start: string, end: string];
export interface ColorPickerGradientOption {
    /** The accessible name. It is not drawn. */
    readonly name: string;
    /** The two colors, as hex codes with six digits. */
    readonly colors: GradientColors;
}
export interface ColorPickerGradientProps extends Omit<ComponentProps<'div'>, 'defaultValue' | 'onChange'> {
    /** The two chosen colors, as hex codes with six digits. Change them yourself in `onChange`. */
    value?: GradientColors;
    /** The two colors that are chosen at first, when you do not set `value`. */
    defaultValue?: GradientColors;
    /** The small swatches, split into two rows. Without it, they are the ones Discord offers for a role. */
    gradients?: readonly ColorPickerGradientOption[];
    /** Dims the large field and all swatches. No color can be chosen. */
    disabled?: boolean;
    /** Called with both colors when someone picks a swatch or changes one of the two. */
    onChange?: (colors: GradientColors) => void;
}
export declare function ColorPickerGradient({ value, defaultValue, gradients, disabled, onChange, className, ...props }: ColorPickerGradientProps): import("react").JSX.Element;
export {};
