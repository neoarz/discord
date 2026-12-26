import { type ComponentProps } from 'react';
import { type IconName } from '../icon/index.js';
export interface CheckboxProps extends Omit<ComponentProps<'input'>, 'type'> {
    /** A 20 pixel icon before the label. It is drawn only with a label. */
    icon?: IconName;
    /** Smaller text under the label. It is drawn only with a label. */
    description?: string;
    /** Draws the label in a quieter color, as beside the buttons of a window. */
    subtle?: boolean;
}
/** A native checkbox: use `defaultChecked`, or `checked` with `onChange`. Children are the label. */
export declare function Checkbox({ icon, description, subtle, children, className, onChange, ...props }: CheckboxProps): import("react").JSX.Element;
