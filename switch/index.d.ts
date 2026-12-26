import { type ComponentProps, type ReactNode } from 'react';
export interface SwitchProps extends Omit<ComponentProps<'input'>, 'type'> {
    /** Smaller text under the label. */
    description?: ReactNode;
    /** Draws a cross or a check in the handle. In Discord this is an accessibility setting that is off at first. */
    showIcons?: boolean;
}
/** A native checkbox drawn as a switch: use `defaultChecked`, or `checked` with `onChange`. Children are the label on its left. */
export declare function Switch({ description, showIcons, children, className, onChange, ...props }: SwitchProps): import("react").JSX.Element;
