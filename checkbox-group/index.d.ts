import { type ComponentProps } from 'react';
import type { IconName } from '../icon/index.js';
export interface CheckboxGroupOption {
    /** What `onChange` gets for this option. Give every option a different one. */
    readonly value: string;
    /** The text beside the checkbox. */
    readonly label: string;
    /** Smaller text under the label. */
    readonly description?: string;
    /** A 20 pixel icon before the label. */
    readonly icon?: IconName;
    /** Dims this option. It cannot be changed. */
    readonly disabled?: boolean;
}
export interface CheckboxGroupProps extends Omit<ComponentProps<'div'>, 'onChange' | 'defaultValue'> {
    /** The checkboxes, from top to bottom. */
    options: readonly CheckboxGroupOption[];
    /** The values that are checked. Change them yourself in `onChange`. */
    value?: readonly string[];
    /** The values that are checked at first, when you do not set `value`. */
    defaultValue?: readonly string[];
    /** How many can be checked. Once that many are, the others are dimmed until one is unchecked. */
    max?: number;
    /** Dims all options. None of them can be changed. */
    disabled?: boolean;
    /** Called with all checked values after each change. */
    onChange?: (value: readonly string[]) => void;
}
/** Checkboxes below each other. Name it with `aria-label`. */
export declare function CheckboxGroup({ options, value, defaultValue, max, disabled, onChange, className, ...props }: CheckboxGroupProps): import("react").JSX.Element;
